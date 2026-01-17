<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    protected $fillable = ['name', 'user_id', 'commentable_id', 'commentable_type'];

    // (8) user wrote many comments (inverse here)
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    // comment belongs to (Article OR Author OR Audience)
    public function commentable()
    {
        return $this->morphTo();
    }
}
