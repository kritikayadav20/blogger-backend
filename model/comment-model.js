const Comment = require('../schemas/comment-schema');

const getCommentDetails = async () => {
  try {
    const comments = await Comment.find().populate('post', 'title');
    console.log('All Comments:', comments);
    return comments;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

const insertComment = async (commentData) => {
  try {
    const payload = { ...commentData };
    if (payload.post_id != null && payload.post == null) {
      payload.post = payload.post_id;
    }
    delete payload.post_id;
    if (payload.created === '' || payload.created == null) {
      delete payload.created;
    }
    const insertResult = await Comment.create(payload);
    console.log(insertResult);
    return insertResult;
  } catch (err) {
    console.log(err);
    throw err;
  }
}

const updateComment = async (Id, commentsData) => {
  try {
    const { comment, subject, status } = commentsData;
    const updateFields = {};
    if (comment !== undefined) updateFields.comment = comment;
    if (subject !== undefined) updateFields.subject = subject;
    if (status !== undefined) updateFields.status = status;

    const updateResult = await Comment.updateOne({ _id: Id }, { $set: updateFields });
    console.log(updateResult);
    return updateResult;
  } catch (err) {
    console.log(err);
    throw err;
  }
};


const deleteComment = async (idpost) => {
  try {
    const deleteResult = await Comment.deleteOne({ _id: idpost });
    console.log(deleteResult);
    return deleteResult;
  } catch (err) {
    console.log(err);
    throw err;
  }
}

module.exports = { getCommentDetails, insertComment, updateComment, deleteComment };
