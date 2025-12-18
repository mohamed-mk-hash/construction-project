<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\TempImage;
use App\Models\Member;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class MemberController extends Controller
{
        public function index()
    {
        $members = Member::orderBy('created_at', 'DESC')->get();
           return response()->json([
            'status' => true,
            'data' => $members
           ]); 

    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(),[
             'name' => 'required',
             'job_title' => 'required|unique:members,job_title'
        ]);

        if($validator->fails()) {
           return response()->json([
            'status' => false,
            'errors' => $validator->errors()
           ]); 
        }

        $member = new Member();
        $member->name = $request->name;
        $member->job_title = Str::slug($request->job_title);
        $member->linkedin_url = $request->linkedin_url;
        $member->status = $request->status;
        $member->save();

          if($request->imageId > 0) {
       
            $tempImage = TempImage::find($request->imageId);

            if($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);

                $fileName = strtotime('now').$member->id.'.'.$ext;

                //create new thumb image 

                //create small thumbnail here
                $sourcePath = public_path('uploads/temp/'.$tempImage->name);
                $destpath = public_path('uploads/member/small/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->coverDown(500,600);
                $image->save($destpath);

                //create large thumbnail here
                $destpath = public_path('uploads/member/large/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->scaleDown(1200);
                $image->save($destpath);

                $member->image = $fileName;
                $member->save();

              
                }
        }

         return response()->json([
            'status' => true,
            'message' => 'member added succesfully'
           ]); 
    }

    public function show($id)
    {
          $member = Member::find($id); 

        if ($member == null) {
            return response()->json([
                'status' => false,
                'message' => 'member Not Found'
            ], 404); 
        }

        
        return response()->json([
            'status' => true,
            'data' => $member,
        ]); 
    }

    public function update(Request $request, $id)
    {
  
        $member = Member::find($id); 

        if ($member == null) {
            return response()->json([
                'status' => false,
                'message' => 'member Not Found'
            ], 404); 
        }

        // 2. Validate the request data
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'job_title' => 'required|unique:members,job_title,'.$id
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ], 422);
        }
        


        $member->name = $request->name;
        $member->job_title = Str::slug($request->job_title);
        $member->linkedin_url = $request->linkedin_url;
        $member->status = $request->status;
        $member->save();

        $member->save(); 

        if($request->imageId > 0) {
            $oldImage = $member->image;
            $tempImage = TempImage::find($request->imageId);

            if($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);

                $fileName = strtotime('now').$member->id.'.'.$ext;

                //create new thumb image 

                //create small thumbnail here
                $sourcePath = public_path('uploads/temp/'.$tempImage->name);
                $destpath = public_path('uploads/member/small/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->coverDown(500,600);
                $image->save($destpath);

                //create large thumbnail here
                $destpath = public_path('uploads/member/large/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->scaleDown(1200);
                $image->save($destpath);

                $member->image = $fileName;
                $member->save();

                if($oldImage != null) {
                   File::delete(public_path('uploads/member/large/'.$oldImage));
                   File::delete(public_path('uploads/member/small/'.$oldImage));
                }
                }
        }

        return response()->json([
            'status' => true,
            'message' => 'member updated succesfully'
        ]); 
    }

     public function destroy($id)
    {
             $member = Member::find($id); 

        if ($member == null) {
            return response()->json([
                'status' => false,
                'message' => 'member Not Found'
            ], 404); 
        }

      File::delete(public_path('uploads/member/large/'.$member->image));
      File::delete(public_path('uploads/member/small/'.$member->image));

        $member->delete();
        
        return response()->json([
            'status' => true,
            'data' => 'member Deleted Succesfully',
        ]); 
    }
}
