import React from "react";
import { useRef, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);

  const getpasswords = async () => {
    let req = await fetch("http://localhost:3000/");
    let passwords = await req.json();
    setpasswordArray(passwords);
    console.log(passwords);
  };

  useEffect(() => {
    getpasswords();
  }, []);

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
  };

  const showPassword = () => {
    passwordRef.current.type = "text";
    if (ref.current.src.includes("icons/hide.svg")) {
      ref.current.src = "icons/eye.svg";
    } else {
      ref.current.src = "icons/hide.svg";
      passwordRef.current.type = "password";
    }
  };

  const savePassword = async () => {
    if (
      form.site.length > 3 &&
      form.username.length > 3 &&
      form.password.length > 3
    ) {

       await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify({id: form.id}),
      });

      setpasswordArray([...passwordArray, { ...form, id: uuidv4() }]);
      await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: uuidv4() }),
      });
      // localStorage.setItem(
      //   "password",
      //   JSON.stringify([...passwordArray, { ...form, id: uuidv4() }])
      // );
      // console.log([...passwordArray, form]);
      setform({ site: "", username: "", password: "" });
    } else {
      alert("password not saved");
    }
  };

  const deletePassword = async (id) => {
    console.log("Deleting password with id", id);
    let c = confirm("Do You really want to delete this password?");
    if (c) {
      setpasswordArray(passwordArray.filter((item) => item.id !== id));
      // localStorage.setItem(
      //   "password",
      //   JSON.stringify(passwordArray.filter((item) => item.id !== id))
      // );
      let res = await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify({id}),
      });
    }
  };

  const editPassword = (id) => {
    console.log("Deleting password with id", id);
    setform({...passwordArray.filter((i) => i.id == id)[0],id:id});
    setpasswordArray(passwordArray.filter((item) => item.id !== id));
    // localStorage.setItem("password", JSON.stringify([...passwordArray, form]));
    // console.log([...passwordArray, form]);
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
   
    <>
      <div className="absolute inset-0 -z-10 h-full w-full bg-black [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>

      <div className="md:mycontainer pt-3 p-4 md:p-0 min-h-screen max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center">
          <span className="text-green-600">&lt;</span>
          Pass
          <span className="text-green-600">OP/&gt;</span>
        </h1>

        <p className="text-green-600 text-center font-medium mb-6">
          Your own Password Manager
        </p>

        {/* Form Section */}
        <div className="flex flex-col p-4 text-black gap-6 items-center w-full">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter Website URL"
            className="border border-green-500 rounded-full hover:bg-green-200 transition w-full p-3"
            type="text"
            name="site"
            id="site"
          />

          <div className="flex flex-col md:flex-row gap-6 w-full">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="border border-green-500 hover:bg-green-200 transition rounded-full w-full p-3"
              type="text"
              name="username"
              id="username"
            />

            <div className="relative w-full">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="border border-green-500 hover:bg-green-200 transition rounded-full w-full p-3"
                type="password"
                name="password"
                id="password"
              />
              <span className="absolute right-3 top-2 cursor-pointer">
                <img
                  ref={ref}
                  width={28}
                  onClick={showPassword}
                  className="p-1"
                  src="icons/eye.svg"
                  alt="eye"
                />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="flex justify-center gap-2 items-center bg-green-600 text-white hover:bg-green-500 rounded-full px-4 py-2 shadow-md transition"
          >
            <lord-icon src="https://cdn.lordicon.com/efxgwrkc.json" trigger="hover"></lord-icon>
            Add Password
          </button>
        </div>

        {/* Password Table */}
        <div className="w-full mt-6">
          <h2 className="text-center font-bold text-2xl py-4">Your Passwords</h2>

          {passwordArray.length === 0 && (
            <div className="text-center text-gray-700 pb-6">No Passwords to Show</div>
          )}

          {passwordArray.length !== 0 && (
            <div className="overflow-x-auto shadow-lg rounded-md">
              <table className="table-auto w-full text-sm md:text-base">
                <thead className="bg-green-600 text-white">
                  <tr>
                    <th className="py-3 px-2">Site</th>
                    <th className="py-3 px-2">Username</th>
                    <th className="py-3 px-2">Password</th>
                    <th className="py-3 px-2">Actions</th>
                  </tr>
                </thead>

                <tbody className="bg-white">
                  {passwordArray.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b hover:bg-gray-100 transition"
                    >
                      <td className="py-2 px-2 text-center w-32">
                        <div className="flex justify-center items-center gap-2">
                          <a
                            href={item.site}
                            target="_blank"
                            className="text-blue-600 underline break-all"
                          >
                            {item.site}
                          </a>
                          <img
                            className="w-5 cursor-pointer"
                            onClick={() => copyText(item.site)}
                            src="icons/copy.svg"
                            alt="copy"
                          />
                        </div>
                      </td>

                      <td className="py-2 px-2 text-center w-32 break-all">
                        <div className="flex justify-center items-center gap-2">
                          <span>{item.username}</span>
                          <img
                            className="w-5 cursor-pointer"
                            onClick={() => copyText(item.username)}
                            src="icons/copy.svg"
                            alt="copy"
                          />
                        </div>
                      </td>

                      <td className="py-2 px-2 text-center w-32 break-all">
                        <div className="flex justify-center items-center gap-2">
                          <span>{"*".repeat(item.password.length)}</span>
                          <img
                            className="w-5 cursor-pointer"
                            onClick={() => copyText(item.password)}
                            src="icons/copy.svg"
                            alt="copy"
                          />
                        </div>
                      </td>

                      <td className="py-2 px-2 text-center w-32">
                        <div className="flex justify-center items-center gap-4">
                          <img
                            className="w-5 cursor-pointer"
                            onClick={() => editPassword(item.id)}
                            src="icons/edit.svg"
                            alt="edit"
                          />
                          <img
                            className="w-5 cursor-pointer"
                            onClick={() => deletePassword(item.id)}
                            src="icons/delete.svg"
                            alt="delete"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}



export default Manager;
