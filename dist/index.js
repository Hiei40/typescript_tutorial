"use strict";
// let x:number =5.50;
// x = 54;
// console.log(x);
Object.defineProperty(exports, "__esModule", { value: true });
// let name: string ="lol lol";
// console.log(name);
let flag = true;
// console.log(flag);
//ملوش ليها لازمها بتكون انو محتاجها يوصلها للتيبسكريبت
// let z:any;
// z = 5;
// z = "5";
// z = true;
// console.log(z);
// let colors : (string | number|(boolean|String)[])[] = ["red", "green", "blue",[true,"hello"]];
// console.log(colors);
// colors.push(5);
// console.log(colors);
// let data:readonly [number,string]=[1,"hello"];
// data.push(5);
// console.log(data);
// type UserType={
//   username: {
//     firstName:String,
//     lastName:String,
//     gender:String,
//     loggedIn:boolean,
//   },
// }
// let user :UserType = {
//   username: {
//     firstName: "mohamed",
//     lastName: "Khalid",
//     gender: "male",
//     loggedIn: true,
//   },
// };
// function sum(n1:number,n2?:number):number{
//   return n1+(n2||0);
// }
// console.log(sum(8));
// interface IUser {
//   name: string;
//   dateOfBirth: number;
//   age(CurrentYear: number): number;
// }
// const User: IUser = {
//   name: "mohamed",
//   dateOfBirth: 2000,
//   age(CurrentYear: number) {
//     return ((CurrentYear || new Date().getFullYear()) - this.dateOfBirth)*365;
//   },
// };
// const User2: IUser = {
//   name: "ali",
//   dateOfBirth: 2000,
//   age(CurrentYear: number) {
//     return ((CurrentYear || new Date().getFullYear()) - this.dateOfBirth)*365;
//   },
// };
// console.log(User2.age(2025));
// console.log(User.age(2025));
// interface IChild extends IUser {
//   parentId: string;
// }
// const child: Partial<IChild> = {
//   name: "Ali",
//   dateOfBirth: 2010,
//   parentId: "P123",
//   age(CurrentYear: number) {
//     if (!this.dateOfBirth) return 0; 
//     return ((CurrentYear || new Date().getFullYear()) - this.dateOfBirth) * 365;
//   },
// };
// console.log(child.age?.(2025));
// const user: Partial<IUser> = {
//   // name: "mohamed",
//   dateOfBirth: 2000,
//   age(CurrentYear: number) {
//     if (!this.dateOfBirth) return 0; 
//     return ((CurrentYear || new Date().getFullYear()) - this.dateOfBirth) * 365;
//   },
// };
class User {
    username;
    _password;
    age;
    // public username:string;
    // private password:string;
    get password() {
        return this._password;
    }
    set password(value) {
        this._password = value;
    }
    constructor(username, _password, age) {
        this.username = username;
        this._password = _password;
        this.age = age;
        // this.password=password;
    }
    getage() {
        return `mr:${this.age} is ${this.username}`;
    }
}
const user = new User("mohamed", "123", 25);
console.log(user.getage());
