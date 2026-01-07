//task2:
//"this" losing context
const user= {
    name: "Aayush bhandari",
    login: function() {
        console.log(this.name);
    }
};

const userlogin = user.login.bind(user);
userlogin();
