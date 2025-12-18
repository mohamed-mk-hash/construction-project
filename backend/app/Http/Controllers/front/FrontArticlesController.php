<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;

class FrontArticlesController extends Controller
{
      public function LatestArticles(Request $request){
        $articles = Article::orderBy("created_at","desc")->where('status',1)->limit($request->limit)->get();

          return response()->json([
            'status'=> 'true',
            'data'=> $articles
        ]);
    }

    public function AllArticles(Request $request){
         $articles = Article::orderBy("created_at","desc")->where('status',1)->get();

          return response()->json([
            'status'=> 'true',
            'data'=> $articles
        ]);
    }

      public function article($id) {
        $article = Article::find( $id );

        if( $article == null ) {
             return response()->json([
            'status'=> false,
            'data'=> 'article Not Found'
        ]);
        }

         return response()->json([
            'status'=> true,
            'data'=> $article
        ]);

         
    }
}
