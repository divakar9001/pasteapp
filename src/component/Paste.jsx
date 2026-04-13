
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeToPaste } from "../PasteApp/slice";

const Paste = () => {
  const dispatch = useDispatch();
  const [searchValue, setSearchValue] = useState("");
  const dastes = useSelector((state) => state.daste.dastes);
  // console.log(dastes);

  const filterData = dastes.filter((paste) =>
    // console.log(paste)
   paste.title.toLowerCase().includes(searchValue.toLowerCase())  
  );

  const deleteAction = (dastesid)=>{
    console.log(dastesid)
    dispatch(removeToPaste(dastesid))
  }

  return (
    <div>
      <input
        type="search"
        placeholder="search here"
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
      />
      <div className="d-flex">
        {filterData?.map((data) => {
          return (
            <div className="col-sm-9 border mt-2 ">
              <div className="d-flex gap-3">
                <h2>title:{data.title}</h2>
                <button className="btn btn-info" onClick={()=>{
                  navigator.clipboard.writeText(data?.content);
                  alert("copy")
                }}>copy</button>
                 <button className="btn btn-warning">edit</button>
                 <button className="btn btn-danger" onClick={()=>deleteAction(data?._id)}>delete</button>
                 <button className="btn btn-success">view</button>
                 <button className="btn btn-primary" onClick={()=>{navigator.share({
                  title:data.title,
                  text:data.content,
                  url:window.location.href
                 })}}>share</button>
              </div>
              <h2>content:{data.content}</h2>
              <p>{data.createdAt}</p>
            </div>
          );
        })}
      </div>
    </div>

  );
};


export default Paste;
