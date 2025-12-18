<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function index() {
        $service = Service::where('status',1)->orderBy('Created_at','DESC')->get();

          return response()->json([
            'status'=> 'true',
            'data'=> $service
        ]);
    }

     public function latestService(Request $request) {
        $service = Service::where('status',1)->take($request->get('limit'))->orderBy('Created_at','DESC')->get();
        
        return response()->json([
            'status'=> true,
            'data'=> $service
        ]);
    }

     public function service($id) {
        $service = Service::find( $id );

        if( $service == null ) {
             return response()->json([
            'status'=> false,
            'data'=> 'Service Not Found'
        ]);
        }

         return response()->json([
            'status'=> true,
            'data'=> $service
        ]);

         
    }
}
