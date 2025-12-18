<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\TempImage;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;
class TestimonialController extends Controller
{

     public function index()
    {
        $testimonials = Testimonial::orderBy('created_at', 'DESC')->get();
           return response()->json([
            'status' => true,
            'data' => $testimonials
           ]); 

    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(),[
             'title' => 'required',
             'citation' => 'required|unique:testimonials,citation'
        ]);

        if($validator->fails()) {
           return response()->json([
            'status' => false,
            'errors' => $validator->errors()
           ]); 
        }

        $testimonial = new Testimonial();
        $testimonial->title = $request->title;
        $testimonial->citation = Str::slug($request->citation);
        $testimonial->comment = $request->comment;
        $testimonial->stars = $request->stars;
        $testimonial->status = $request->status;
        $testimonial->save();

          if($request->imageId > 0) {
       
            $tempImage = TempImage::find($request->imageId);

            if($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);

                $fileName = strtotime('now').$testimonial->id.'.'.$ext;

                //create new thumb image 

                //create small thumbnail here
                $sourcePath = public_path('uploads/temp/'.$tempImage->name);
                $destpath = public_path('uploads/testimonial/small/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->coverDown(500,600);
                $image->save($destpath);

                //create large thumbnail here
                $destpath = public_path('uploads/testimonial/large/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->scaleDown(1200);
                $image->save($destpath);

                $testimonial->image = $fileName;
                $testimonial->save();

              
                }
        }

         return response()->json([
            'status' => true,
            'message' => 'testimonial added succesfully'
           ]); 
    }

    public function show($id)
    {
          $testimonial = Testimonial::find($id); 

        if ($testimonial == null) {
            return response()->json([
                'status' => false,
                'message' => 'Testimonial Not Found'
            ], 404); 
        }

        
        return response()->json([
            'status' => true,
            'data' => $testimonial,
        ]); 
    }

    public function update(Request $request, $id)
    {
  
        $testimonial = Testimonial::find($id); 

        if ($testimonial == null) {
            return response()->json([
                'status' => false,
                'message' => 'testimonial Not Found'
            ], 404); 
        }

        // 2. Validate the request data
        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'citation' => 'required|unique:testimonials,citation,' . $id . ',id' 
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ], 422);
        }
        

        $testimonial->title = $request->title;
        $testimonial->citation = Str::slug($request->citation);
        $testimonial->comment = $request->comment;
        $testimonial->stars = $request->stars;
        $testimonial->status = $request->status;
        $testimonial->save();

        $testimonial->save(); 

        if($request->imageId > 0) {
            $oldImage = $testimonial->image;
            $tempImage = TempImage::find($request->imageId);

            if($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);

                $fileName = strtotime('now').$testimonial->id.'.'.$ext;

                //create new thumb image 

                //create small thumbnail here
                $sourcePath = public_path('uploads/temp/'.$tempImage->name);
                $destpath = public_path('uploads/testimonial/small/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->coverDown(500,600);
                $image->save($destpath);

                //create large thumbnail here
                $destpath = public_path('uploads/testimonial/large/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->scaleDown(1200);
                $image->save($destpath);

                $testimonial->image = $fileName;
                $testimonial->save();

                if($oldImage != null) {
                   File::delete(public_path('uploads/testimonial/large/'.$oldImage));
                   File::delete(public_path('uploads/testimonial/small/'.$oldImage));
                }
                }
        }

        return response()->json([
            'status' => true,
            'message' => 'testimonial updated succesfully'
        ]); 
    }

     public function destroy($id)
    {
             $testimonial = Testimonial::find($id); 

        if ($testimonial == null) {
            return response()->json([
                'status' => false,
                'message' => 'testimonial Not Found'
            ], 404); 
        }

      File::delete(public_path('uploads/testimonial/large/'.$testimonial->image));
      File::delete(public_path('uploads/testimonial/small/'.$testimonial->image));

        $testimonial->delete();
        
        return response()->json([
            'status' => true,
            'data' => 'testimonial Deleted Succesfully',
        ]); 
    }
}
