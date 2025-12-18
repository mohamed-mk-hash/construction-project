<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function LatestProjects(Request $request){
        $projects = Project::orderBy("created_at","desc")->where('status',1)->limit($request->limit)->get();

          return response()->json([
            'status'=> 'true',
            'data'=> $projects
        ]);
    }

    public function allProjects(Request $request){
         $projects = Project::orderBy("created_at","desc")->where('status',1)->get();

          return response()->json([
            'status'=> 'true',
            'data'=> $projects
        ]);
    }

       public function project($id) {
        $project = Project::find( $id );

        if( $project == null ) {
             return response()->json([
            'status'=> false,
            'data'=> 'project Not Found'
        ]);
        }

         return response()->json([
            'status'=> true,
            'data'=> $project
        ]);

         
    }
}
