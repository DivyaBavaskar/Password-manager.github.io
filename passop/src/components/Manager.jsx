import React from "react";
import { useRef, useState, useEffect } from "react";
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    let passwordArray;
    if (passwords) {
      setpasswordArray(JSON.parse(passwords));
    }
  }, []);

  const copyText=(text)=>{
    navigator.clipboard.writeText(text)
  }

  const showPassword = () => {
    passwordRef.current.type= "text"   
     if (ref.current.src.includes("icons/hide.svg")) {
      ref.current.src = "icons/eye.svg";
    } else {
      ref.current.src = "icons/hide.svg";
      passwordRef.current.type = "password"
    }
  };
  const savePassword = () => {
    if(form.site.length>3 && form.username.length>3 && form.password.length>3){
    setpasswordArray([...passwordArray,{...form, id: uuidv4()}]);
    localStorage.setItem("password", JSON.stringify([...passwordArray,{...form, id: uuidv4()}]));
    console.log([...passwordArray, form]);
    setform({site:"",username:"",password:""})
    }else{
      alert("password not saved")
    }
  };

   const deletePassword = (id) => {
    console.log("Deleting password with id",id)
    let c = confirm("Do You really want to delete this password?")
    if(c){
    setpasswordArray(passwordArray.filter(item=>item.id!==id));
    localStorage.setItem("password", JSON.stringify(passwordArray.filter(item=>item.id!==id)));
    }
    
  };

   const editPassword = (id) => {
    console.log("Deleting password with id",id)
    setform(passwordArray.filter(i=>i.id==id)[0])
    setpasswordArray(passwordArray.filter(item=>item.id!==id));
    // localStorage.setItem("password", JSON.stringify([...passwordArray, form]));
    // console.log([...passwordArray, form]);
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="absolute inset-0 -z-10 h-full w-full bg-black [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
      <div className="md:mycontainer pt-3 p-2 md:p-0  min-h-[32.2h] ">
      {/* <div className="md:mycontainer p-2 md:p-0"> */}
        <h1 className="text-2xl font-bold text-center">
          <span className="text-green-600"> &lt;</span>
          Pass
          <span className="text-green-600">OP/&gt;</span>
        </h1>
        <p className="text-green-600 text-center font-medium">
          Your own Password Manager
        </p>

        <div className="flex  flex-col p-4 text-black gap-8 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder=" Enter Website URL"
            className="border border-green-500 rounded-full hover:bg-green-300 w-full p-4 py-1"
            type="text"
            name="site"
            id="site"
          />
          <div className="flex flex-col md:flex-row gap-8  justify-between">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder=" Enter Username"
              className="border border-green-500 hover:bg-green-300 rounded-full  p-4 py-1"
              type="text"
              name="username"
              id="username"
            />
            <div className="relative">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="border border-green-500  hover:bg-green-300 rounded-full p-4 py-1"
                type="password"
                name="password"
                id="password"
              />
              <span className="absolute right-2 top-1">
                <img
                  ref={ref}
                  width={25}
                  className="p-1 cursor-pointer"
                  onClick={showPassword}
                  src="icons/eye.svg
              "
                  alt="eye"
                />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="flex justify-center gap-2 items-center bg-green-600 hover:bg-green-300 rounded-full px-2 py-1 w-fit"
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
            ></lord-icon>{" "}
            Add Password
          </button>
        </div>
        <div className="passwprds">
          <h2 className=" flex justify-center font-bold text-2xl py-4">Your Passwords</h2>
          {passwordArray.length === 0 && <div>No Passwords to Show</div>}
          {passwordArray.length != 0 && 
          <table className="table-auto w-full rounded-md overflow-hidden mb-10">
            <thead className=" bg-green-600 text-white">
              <tr>
                <th className="py-2">Site</th>
                <th className="py-2">Username</th>
                <th className="py-2">Passwords</th>
                <th className="py-2">Actions</th> 
              </tr>
            </thead>
            <tbody className="bg-purple-150">
              {passwordArray.map((item,index)=>{
                return <tr key={index}>
                <td className=" py-2 text-center w-32 "> <div className="flex justify-center items-center"><span><a href={item.site} target="_blank">{item.site}</a></span><div onClick= {()=>{copyText(item.site)}}><img className="w-5 cursor-pointer pl-1.5 pt-0.5" src="icons/copy.svg" alt="" /></div></div></td>
                <td className="  py-2 text-center w-32"><div className="flex justify-center items-center" > <span>{item.username}</span><div onClick= {()=>{copyText(item.username)}}><img className="w-5 cursor-pointer pl-1.5 pt-0.5" src="icons/copy.svg" alt="" /></div></div></td>
                <td className="  py-2 text-center w-32"><div className="flex justify-center items-center" > <span>{item.password}</span><div onClick= {()=>{copyText(item.password)}}><img className="w-5 cursor-pointer pl-1.5 pt-0.5" src="icons/copy.svg" alt="" /></div></div></td>
                <td className=" justify-center  py-2 text-center w-32">
                  <div className="flex justify-center gap-2 items-center" >
                <img  className="w-5 cursor-pointer"   onClick={()=>{editPassword(item.id)}} src="icons/edit.svg" alt="" />
                <img className="w-5 cursor-pointer" onClick={()=>{deletePassword(item.id)}} src="icons/delete.svg" alt="" />
                
                
                </div>
                </td>
              </tr>
          })}
            </tbody>
          </table>
          }
        </div>
      </div>
    </>
  );
};

export default Manager;


/* 
C:\Users\Divya Bavaskar\OneDrive\Desktop\code_with_harry_expressjs\Password_Manager(React.js)


there are 3 folder 
1. Passop -> npm run dev 
2. Passop-mongo -> npm run dev
3. inside passop-mongo backend(open with vscode) then open server.js  => node --watch server.js

first open these three & run all.
2.Passop-mongo now go to website & type your details....

now open mongoDb : then go to localhost -> connect it  then open  passop database then check whatever you have entered are there...
& also run server.js then on local3000 port also we can see the details ....
*/
