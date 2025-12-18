<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
class AuthenticationController extends Controller
{
    public function authenticate(Request $request) {
       $validator = Validator::make($request->all(), 
        [
            "email"=> 'required|email',
            "password"=> 'required',
        ]
        );

        if( $validator->fails() ) {
          return response()->json([
            'status' => 'error',
            'errors'=> $validator->errors()
          ]);  
    } else {
        $creadentials = [
           'email'=> $request->email,
           'password'=> $request->password
        ];

        if(Auth::attempt($creadentials)) {

            $user = User::find(Auth::user()->id);

            $token = $user->createToken('token')->plainTextToken;

            return response()->json([
                'status'=> 'true',
                'token'=> $token,
                'id'=> Auth::user()->id
            ]);
       }  else {
        return response()->json([
            'status'=> 'message',
            'message'=> 'either email/password is incorrect'
        ]);
       }
    }
        
    }
    public function logout(Request $request) {
        $user = User::find(Auth::user()->id);
        $user->tokens()->delete();
       
        return response()->json([
            'status'=> 'true',
            'message'=> 'Logout Successfully'
        ]);
      }  
}
