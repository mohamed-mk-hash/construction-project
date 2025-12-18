<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\Request;

class FrontTestimonialController extends Controller
{
    public function LatestTestimonial(Request $request){
        $testimonials = Testimonial::orderBy("created_at","desc")->where('status',1)->limit($request->limit)->get();

          return response()->json([
            'status'=> 'true',
            'data'=> $testimonials
        ]);
    }

    public function AllTestimonial(Request $request){
         $testimonials = Testimonial::orderBy("created_at","desc")->where('status',1)->get();

          return response()->json([
            'status'=> 'true',
            'data'=> $testimonials
        ]);
    }
}
