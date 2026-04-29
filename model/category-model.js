const Category = require('../schemas/category-schema');

const getCatDetails = async () => {
  try {
    //const categories = await Category.find();
    const categories = await Category.find()
    //.populate('posts', '_id title description');
    
    console.log('All Categories:', categories);
    return categories;
  } catch (error) { 
    console.error(error);
    
  }
}

const addCategory = async (categoryData) => {
  try {
    const insertResult = await Category.create(categoryData);
    console.log(insertResult);
    return insertResult;
  } catch (err) {
    console.log(err);
    throw err;
  }
}

const updateCategory = async (catid, catPostData) => {
  try {
    console.log(catid);
    console.log(catPostData)
    const name = catPostData.category_name || catPostData.cat_name;
    const desc = catPostData.description || catPostData.cat_desc;
    const setDoc = { category_name: name, description: desc };
    if (catPostData.status !== undefined) setDoc.status = catPostData.status;
    const updateResult = await Category.updateOne({ _id: catid }, { $set: setDoc });
    console.log(updateResult);
    return updateResult;
  } catch (err) {
    console.log(err);
  }
}


const deleteCatData = async (catid) => {
  try {
    const deleteResult = await Category.deleteMany({ _id: catid  });
    console.log(deleteResult);
    return deleteResult;
  } catch (err) {
    console.log(err);
   
  }
}

module.exports = { getCatDetails, addCategory, updateCategory, deleteCatData };
