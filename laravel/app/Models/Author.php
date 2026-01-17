<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Author extends Model
{
    protected $fillable = ['name', 'user_id'];

    // (1) author has one user (FK authors.user_id)
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    // (3) author wrote multiple articles (FK articles.author_id)
    public function articles()
    {
        return $this->hasMany(Article::class, 'author_id');
    }

    // (7) author have many comments (polymorphic)
    public function comments()
    {
        return $this->morphMany(Comment::class, 'commentable');
    }

    // (9) author has many audience (hasManyThrough via articles)
    public function audiences()
    {
        return $this->hasManyThrough(
            Audience::class, // final model
            Article::class,  // through model
            'author_id',     // articles.author_id
            'article_id',    // audiences.article_id
            'id',            // authors.id
            'id'             // articles.id
        );
    }
}
