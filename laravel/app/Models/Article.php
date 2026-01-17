<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    protected $fillable = ['name', 'author_id'];

    public function author()
    {
        return $this->belongsTo(Author::class, 'author_id');
    }

    // (4) article have many audiences
    public function audiences()
    {
        return $this->hasMany(Audience::class, 'article_id');
    }

    // (6) article have many comments (polymorphic)
    public function comments()
    {
        return $this->morphMany(Comment::class, 'commentable');
    }
}
