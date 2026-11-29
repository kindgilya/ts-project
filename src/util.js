var user = {
    id: 1,
    age: 24,
    name: "Anna",
};
var printUser = function (user) {
    var template = "id: ".concat(user.id, ", age: ").concat(user.age, ", name: ").concat(user.name);
    return template;
};
console.log(printUser(user));
