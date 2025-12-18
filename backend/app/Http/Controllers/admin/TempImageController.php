<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class TempImageController extends Controller
{
    public function store(Request $request) {
        $validator = Validator::make($request->all(), [
            'image' => 'required|mimes:png,jpg,jpeg,gif'
        ]);

        if($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ]);
        }

        $image = $request->file('image');

        $ext = $image->getClientOriginalExtension();
        $imageName = time() . '.' . $ext;

        // Save DB record
        $model = new TempImage();
        $model->name = $imageName;
        $model->save();

        // Paths
        $uploadPath = public_path('uploads/temp');
        $thumbPath  = public_path('uploads/temp/thumb');

        // Create dirs if missing
        if (!file_exists($uploadPath)) mkdir($uploadPath, 0755, true);
        if (!file_exists($thumbPath)) mkdir($thumbPath, 0755, true);

      
        $image->move($uploadPath, $imageName);

    
        $manager = new ImageManager(new Driver());
        $img = $manager->read($uploadPath . '/' . $imageName);

     
        $img->cover(300, 300);
        $img->save($thumbPath . '/' . $imageName);

        return response()->json([
            'status' => true,
            'data' => $model,
            'message' => 'image uploaded successfully',
        ]);
    }
}
