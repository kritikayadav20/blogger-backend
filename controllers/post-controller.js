const postModel = require('../model/posts-model');

function normalizePostBody(body) {
  const data = { ...body };
  if (data.cat_id != null && data.category == null) data.category = data.cat_id;
  if (data.auth_id != null && data.author == null) data.author = data.auth_id;
  delete data.cat_id;
  delete data.auth_id;
  delete data.created;
  return data;
}

let getpostsdetails = async (req, res) => {
    try{
        let postData = await postModel.getPostDetails();
        res.send(postData)
    }catch(err){
        console.log(err);
        res.send(err);
    }
}

let addPosts = async (req, res) => {
    let data = normalizePostBody(req.body);
    try{
        let postData = await postModel.addPostDetails(data);
        res.send(postData)
        console.log(postData)
    }catch(err){
        res.send(err);
        console.log(err)
    }
}

let updatePosts = async (req, res) => {
    let id = req.params.cid;
    let PostData = normalizePostBody(req.body);
    try{
        let postData = await postModel.updatePostDetails(id, PostData);
        res.send(postData)
    }catch(err){
        res.send(err);
    }
}

let deletePosts = async (req, res) => {
    try{
        let postData = await postModel.deletePostDetails(req.params.cid);
        res.send(postData)
    }catch(err){
        res.send(err);
    }
}

module.exports = { getpostsdetails,addPosts,updatePosts,deletePosts  }