import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPaste, updateToPaste } from "../PasteApp/slice";

const Home = () => {
  const [tittle, setTittle] = useState("");
  const [vlaue, setValue] = useState("");
  const [search, setSearch] = useSearchParams();
  const pasteId = search.get("pasteId");
  const dispatch = useDispatch();

  const makePaste = () => {
    const paste = {
      title: tittle,
      content: vlaue,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toString(),
    };

    if (pasteId) {
      dispatch(updateToPaste(paste));
    } else {
      dispatch(addToPaste(paste));
    }

    // after creation and updation

    setTittle("");
    setValue("");
    setSearch({});
  };
  return (
    <div className="mt-4 d-flex gap-2">
      <input
        type="text"
        placeholder="enter tittle here"
        value={tittle}
        onChange={(e) => {
          setTittle(e.target.value);
        }}
      />
      <button className=" border-rounded" onClick={makePaste}>
        {pasteId ? "update my paste" : "create my paste"}
      </button>
      <textarea
        value={vlaue}
        placeholder="enter content"
        onChange={(e) => setValue(e.target.value)}
      ></textarea>
    </div>
  );
};

export default Home;
