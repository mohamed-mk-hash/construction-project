<?php

use App\Http\Controllers\admin\ArtocleControllerler;
use App\Http\Controllers\admin\DashboardController;
use App\Http\Controllers\admin\MemberController;
use App\Http\Controllers\admin\ProjectController;
use App\Http\Controllers\admin\ServiceController;
use App\Http\Controllers\admin\TestimonialController;
use App\Http\Controllers\front\ContactController;
use App\Http\Controllers\front\FrontArticlesController;
use App\Http\Controllers\front\FrontTestimonialController;
use App\Http\Controllers\front\ServiceController as FrontServiceController;
use App\Http\Controllers\front\ProjectController as FrontProjectController;
use App\Http\Controllers\front\MemberController as FrontMemberController;
use App\Http\Controllers\admin\TempImageController;
use App\Http\Controllers\AuthenticationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('authenticate', [AuthenticationController::class, 'authenticate']  );
Route::get('get-services',[FrontServiceController::class,'index']);
Route::get('get-latest-services',[FrontServiceController::class,'latestService']);
Route::get('get-service/{id}',[FrontServiceController::class,'service']);

Route::post('contact-now',[ContactController::class,'index']);


Route::get('get-projects',[FrontProjectController::class,'allProjects']);
Route::get('get-latest-projects',[FrontProjectController::class,'LatestProjects']);
Route::get('get-project/{id}',[FrontProjectController::class,'project']);


Route::get('get-articles',[FrontArticlesController::class,'AllArticles']);
Route::get('get-latest-articles',[FrontArticlesController::class,'LatestArticles']);
Route::get('get-article/{id}',[FrontArticlesController::class,'article']);

Route::get('get-testimonials',[FrontTestimonialController::class,'AllTestimonial']);
Route::get('get-latest-testimonials',[FrontTestimonialController::class,'LatestTestimonial']);

Route::get('get-members',[FrontMemberController::class,'AllMember']);



Route::group(['middleware' => ['auth:sanctum']],function(){
    Route::get('dashboard', [DashboardController::class, 'index']  );
    Route::get('logout', [AuthenticationController::class, 'logout']  );

    //Service Routes 

    Route::post('services', [ServiceController::class, 'store']  );
    Route::get('services', [ServiceController::class, 'index']  );
    Route::post('services/{id}', [ServiceController::class, 'update']);
    Route::get('services/{id}', [ServiceController::class, 'show']);
    Route::delete('services/{id}', [ServiceController::class, 'destroy']);


     //Projects Routes 

     Route::post('projects', [ProjectController::class, 'store']  );
     Route::get('projects', [ProjectController::class, 'index']  );
     Route::put('projects/{id}', [ProjectController::class, 'update']  );
    Route::get('projects/{id}', [ProjectController::class, 'show']  );
     Route::delete('projects/{id}', [ProjectController::class, 'destroy']  );

     //Articles Route

    Route::post('articles', [ArtocleControllerler::class, 'store']  );
    Route::get('articles', [ArtocleControllerler::class, 'index']  );
    Route::put('articles/{id}', [ArtocleControllerler::class, 'update']  );
    Route::get('articles/{id}', [ArtocleControllerler::class, 'show']  );
    Route::delete('articles/{id}', [ArtocleControllerler::class, 'destroy']  );

    //Testimonial Route

    Route::post('testimonials', [TestimonialController::class, 'store']  );
    Route::get('testimonials', [TestimonialController::class, 'index']  );
    Route::get('testimonials/{id}', [TestimonialController::class, 'show']  );
    Route::put('testimonials/{id}', [TestimonialController::class, 'update']  );
    Route::delete('testimonials/{id}', [TestimonialController::class, 'destroy']  );

    //Members Route

    Route::post('members', [MemberController::class, 'store']  );
    Route::get('members', [MemberController::class, 'index']  );
    Route::get('members/{id}', [MemberController::class, 'show']  );
    Route::put('members/{id}', [MemberController::class, 'update']  );
    Route::delete('members/{id}', [MemberController::class, 'destroy']  );

    //Temp images Route
     Route::post('temp-images', [TempImageController::class, 'store']  );
});