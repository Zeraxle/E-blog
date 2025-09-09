import {DataTypes} from 'sequelize'
import Post from './post.model.js'
import User from './user.model.js'
import { sequelize } from '../config/sequelize.config.js'

export const Like = sequelize.define('likes', {

    userId : {
        type : DataTypes.BIGINT,
        allowNull : false,
    },

    postId : {
        type : DataTypes.BIGINT,
        allowNull : false,
    },
},
    {timestamps : true},

)

export const LikestoUserandPostRelationship = () =>{

    User.belongsToMany(Post, {
        through: Like,      
        foreignKey: 'userId',
        otherKey: 'postId',
        as: 'likedPosts'   
    });

    Post.belongsToMany(User, {
        through: Like,     
        foreignKey: 'postId',
        otherKey: 'userId',
        as: 'likers'      
    });
    
    



}



export default Like