const mongoose= require('mongoose');

mongoose.connect('mongodb+srv://baderhajji7321:Mongodb-1@cluster0.7igsynr.mongodb.net/'
).then(()=>console.log('database connected successfully')).catch((err)=>console.log(err));

const userSchema= new mongoose.Schema({
    name : String,
    email: String,
    age: Number,
    isActive: Boolean,
    tags: [String],
    createdAt: {type: Date, default: Date.now}
});

// Create user model
const User = mongoose.model('User',userSchema);

async function runQueryExemples() {
    try{
        //create new document of users according to the number ellements of tags and saved in the mongodb atlas database
          const newUser=await User.create({
               name : 'Updated user',
               email: 'Updateduser@gmail.com',
               age: 45,
               isActive: true,
               tags: ['developer'],
           })
           console.log('Created new user',newUser);

    // find all the users already saved
        // const allUsers =await User.find({});
        // console.log(allUsers);
    
    //find only the users with isActive equal true
        //  const getUserOfActiveFalse= await User.find({isActive: true});
        //  console.log(getUserOfActiveFalse);
    
    //find one user with name Jack savi    
    // const getJackSaviUser = await User.findOne({name:'Jack savi'});
    // console.log(getJackSaviUser);
    
    //get the last created User with it's id
        // const getLastCreatedUserByUserId= await User.findById(newUser._id);
        // console.log(getLastCreatedUserByUserId);
    
    //find or get all the users only with the names and emails without Ids
        // const selectedFields= await User.find().select('name email -_id');
        // console.log(selectedFields);
    
    //find all users with a limit of 2 users and with skiping the first saved user
        // const limitedUsers= await User.find().limit(2).skip(1);
        // console.log(limitedUsers);
        
    //get the users in order acording age 
    //if age : 1 from the yongest to the older or -1 the opposate order 
        // const sortedUsers= await User.find().sort({age: 1});
        // console.log(sortedUsers);
    
    //get the number of users with isActivate is true or false
        // const countDocuments= await User.countDocuments({isActive: true});
        // console.log(countDocuments);
    // delete the newUser from database
        // const deletedUser= await User.findByIdAndDelete(newUser._id)
        // console.log('deleted user ->',deletedUser);

    //Update the new user's age and add new tag acording to its id and 
        const updatedUser= await User.findByIdAndUpdate(newUser._id,{
            $set : {age :100}, $push: {tags: 'updated'}
        },{new:true})
        console.log('updated user',updatedUser);
        
    }catch(e){
        console.log('Error ->',e);
    }finally{
        await mongoose.connection.close();
    }
}

runQueryExemples();

