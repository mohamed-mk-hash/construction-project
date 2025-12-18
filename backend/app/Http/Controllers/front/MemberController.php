<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Member;
use Illuminate\Http\Request;

class MemberController extends Controller
{
    public function AllMember(Request $request){
         $members = Member::orderBy("created_at","desc")->where('status',1)->get();

          return response()->json([
            'status'=> 'true',
            'data'=> $members
        ]);
    }
}
