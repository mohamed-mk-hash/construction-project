<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;
class ServiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $services = Service::orderBy('created_at', 'DESC')->get();
           return response()->json([
            'status' => true,
            'data' => $services
           ]); 

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(),[
             'title' => 'required',
             'slug' => 'required|unique:services,slug'
        ]);

        if($validator->fails()) {
           return response()->json([
            'status' => false,
            'errors' => $validator->errors()
           ]); 
        }

        $model = new Service();
        $model->title = $request->title;
        $model->short_desc = $request->short_desc;
        $model->slug = Str::slug($request->slug);
        $model->content = $request->content;
        $model->status = $request->status;
        $model->save();

          if($request->imageId > 0) {
       
            $tempImage = TempImage::find($request->imageId);

            if($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);

                $fileName = strtotime('now').$model->id.'.'.$ext;

                //create new thumb image 

                //create small thumbnail here
                $sourcePath = public_path('uploads/temp/'.$tempImage->name);
                $destpath = public_path('uploads/service/small/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->coverDown(500,600);
                $image->save($destpath);

                //create large thumbnail here
                $destpath = public_path('uploads/service/large/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->scaleDown(1200);
                $image->save($destpath);

                $model->image = $fileName;
                $model->save();

              
                }
        }

         return response()->json([
            'status' => true,
            'message' => 'service added succesfully'
           ]); 
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
          $service = Service::find($id); 

        if ($service == null) {
            return response()->json([
                'status' => false,
                'message' => 'Service Not Found'
            ], 404); 
        }

        
        return response()->json([
            'status' => true,
            'data' => $service,
        ]); 
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Service $service)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
 public function update(Request $request, $id)
    {
  
        $service = Service::find($id); 

        if ($service == null) {
            return response()->json([
                'status' => false,
                'message' => 'Service Not Found'
            ], 404); 
        }

        // 2. Validate the request data
        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'slug' => 'required|unique:services,slug,' . $id . ',id' 
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ], 422);
        }
        

        $service->title = $request->title;
        $service->short_desc = $request->short_desc;
        $service->slug = Str::slug($request->slug); // Use imported Str facade
        $service->content = $request->content;
        $service->status = $request->status;

        $service->save(); 

        if($request->imageId > 0) {
            $oldImage = $service->image;
            $tempImage = TempImage::find($request->imageId);

            if($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);

                $fileName = strtotime('now').$service->id.'.'.$ext;

                //create new thumb image 

                //create small thumbnail here
                $sourcePath = public_path('uploads/temp/'.$tempImage->name);
                $destpath = public_path('uploads/service/small/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->coverDown(500,600);
                $image->save($destpath);

                //create large thumbnail here
                $destpath = public_path('uploads/service/large/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->scaleDown(1200);
                $image->save($destpath);

                $service->image = $fileName;
                $service->save();

                if($oldImage != null) {
                   File::delete(public_path('uploads/service/large/'.$oldImage));
                   File::delete(public_path('uploads/service/small/'.$oldImage));
                }
                }
        }

        return response()->json([
            'status' => true,
            'message' => 'service updated succesfully'
        ]); 
    }




    public function destroy($id)
    {
             $service = Service::find($id); 

        if ($service == null) {
            return response()->json([
                'status' => false,
                'message' => 'Service Not Found'
            ], 404); 
        }

      File::delete(public_path('uploads/service/large/'.$service->image));
      File::delete(public_path('uploads/service/small/'.$service->image));

        $service->delete();
        
        return response()->json([
            'status' => true,
            'data' => 'Service Deleted Succesfully',
        ]); 
    }
}