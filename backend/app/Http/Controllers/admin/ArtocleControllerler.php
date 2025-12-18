<?php

namespace App\Http\Controllers\admin;

use App\Models\Article;
use App\Http\Controllers\Controller;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class ArtocleControllerler extends Controller
{
        public function index(){
          $article = Article::orderBy('created_at', 'DESC')->get();
           return response()->json([
            'status' => true,
            'data' => $article
           ]); 
    }

      public function show($id) {
           $article = Article::find($id);

         if($article == null) {
        return response()->json([
            'status'=> false,
            'errors'=> 'article Not Found'
        ]);
    }

          return response()->json([
            'status'=> true,
            'data'=> $article
        ]);
    }

    public function store(Request $request) {

        $request->merge(['slug' => Str::slug($request->slug)]);

        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'slug' => 'required|unique:articles,slug',
        ]);

        if($validator->fails()) {
           return response()->json([
            'status' => false,
            'errors' => $validator->errors()
           ]); 
        }

        $article = new Article();
        $article->title = $request->title;
        $article->slug = Str::slug($request->slug);
        $article->author = $request->author;
        $article->content = $request->content;
        $article->status = $request->status;
        $article->save();

           if($request->imageId > 0) {
       
            $tempImage = TempImage::find($request->imageId);

            if($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);

                $fileName = strtotime('now').$article->id.'.'.$ext;

                
                $sourcePath = public_path('uploads/temp/'.$tempImage->name);
                $destpath = public_path('uploads/articles/small/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->coverDown(450,300);
                $image->save($destpath);

                //create large thumbnail here
                $destpath = public_path('uploads/articles/large/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->scaleDown(1200);
                $image->save($destpath);

                $article->image = $fileName;
                $article->save();

              
                }
        }

        
         return response()->json([
            'status' => true,
            'message' => 'Article added succesfully'
           ]); 
    }

     public function update($id, Request $request ) {

         $article = Article::find($id);

         if($article == null) {
        return response()->json([
            'status'=> false,
            'errors'=> 'article Not Found'
        ]);
         }

        
          $request->merge(['slug' => Str::slug($request->slug)]);

        $validator = Validator::make($request->all(),[
         'title' => 'required',
         'slug' => 'required|unique:articles,slug,' . $id . ',id'        
          ]
        );

        if($validator->fails()){
        return response()->json([
            'status'=> false,
            'errors'=> $validator->errors()
        ]);
        }

        
        $article->title = $request->title;
        $article->slug = Str::slug($request->slug);
        $article->author = $request->author;
        $article->content = $request->content;
        $article->status = $request->status;
       
       $article->save();


          if($request->imageId > 0) {
             $oldImage = $article->image;

            $tempImage = TempImage::find($request->imageId);

            if($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);

                $fileName = strtotime('now').$article->id.'.'.$ext;

                //create new thumb image 

                //create small thumbnail here
                $sourcePath = public_path('uploads/temp/'.$tempImage->name);
                $destpath = public_path('uploads/articles/small/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->coverDown(500,600);
                $image->save($destpath);

                //create large thumbnail here
                $destpath = public_path('uploads/articles/large/'.$fileName);
                $managar = new ImageManager(Driver::class);
                $image = $managar->read($sourcePath);
                $image->scaleDown(1200);
                $image->save($destpath);

                $article->image = $fileName;
                $article->save();

              
                
                if($oldImage != null) {
                   File::delete(public_path('uploads/articles/large/'.$oldImage));
                   File::delete(public_path('uploads/articles/small/'.$oldImage));
                }
                }
        }


         return response()->json([
            'status'=> true,
            'message'=> 'article Updated Succesfully'
        ]);
    }

      public function destroy($id) {
           $article = Article::find($id);

         if($article == null) {
        return response()->json([
            'status'=> false,
            'errors'=> 'article Not Found'
        ]);
    }
            File::delete(public_path('uploads/articles/large/'.$article->image));
            File::delete(public_path('uploads/articles/small/'.$article->image));

        $article->delete();


          return response()->json([
            'status'=> true,
            'message'=> 'Article deleted succesfully'
        ]);
    }
}
