const userModel = require('../model/user-model')


let getUserDetail = async(req,res)=>{
    try{
        let data = await userModel.getUserData();
        res.send(data)
        
    }catch(err){
        res.send(err);
    }
}

let addUserDetail = async(req,res)=>{
    try{
        let userData = req.body;
        let data = await userModel.addUser(userData);
        res.send(data)
        
    }catch(err){
        res.send(err);
    }
}

let getUserByIdDetail = async (req, res) => {
    try {
        const data = await userModel.getUserById(req.params.uid);
        if (!data) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.send(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to load user' });
    }
};

let updateUserDetail = async (req, res) => {
    try {
        const updated = await userModel.updateUserById(req.params.uid, req.body);
        if (!updated) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.send(updated);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to update user' });
    }
};

let  userLogin= async (req, res)=> {
  
    let userData = req.body;
   
   try{
    let data = await userModel.loginUserdata(userData);
    res.send(data);

   }catch (err){
    res.send(err);
    console.log(err)
   }
  }

  module.exports = {getUserDetail, userLogin, addUserDetail, getUserByIdDetail, updateUserDetail};