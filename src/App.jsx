/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";

import "./App.css";
import axios from "axios";

const BASE_URL = "http://localhost:3000/posts/";

function App() {
  const getPost = async () => {
    // let { data } = await axios.get(BASE_URL);
    // console.log(data);
    let response = await axios.get(BASE_URL);
    console.log(response.data);
  };

  const getPostById = async (userId) => {
    const response = await axios.get(BASE_URL + userId);
    console.log(response.data);
  };

  const createPost = async (newPost) => {
    //Post: veri eklemek icin kullanilir
    const response = await axios.post(`${BASE_URL}`, newPost);
    console.log("response=>", response.data);
  };

  const updatePosts = async (postId, updatePost) => {
    //Put:veri guncellemek icin kullanilir
    let response = await axios.put(BASE_URL + postId, updatePost);
    console.log(response.data);
  };

  useEffect(() => {
    // getPost();
    // getPostById(2);

    // const newPost = {
    //   title: "Naber",
    //   views: 234,
    // };
    // createPost(newPost);

    let updatePost = {
      title: "9",
      views: 244533,
    };

    updatePosts("dff4", updatePost);
  });
  // getPost();
  return <></>;
}

export default App;
