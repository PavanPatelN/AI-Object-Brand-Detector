import React, { useState, useRef, useEffect } from "react";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import "@tensorflow/tfjs";

import parrotImg from "./assets/parrot.png";

const brandLinks = {
  person: "https://www.amazon.com/s?k=figurines",
  "cell phone": "https://www.apple.com/shop/buy-iphone",
  cup: "https://www.amazon.com/s?k=coffee+cup",
  bottle: "https://www.amazon.com/s?k=water+bottle",
  laptop: "https://www.amazon.com/s?k=laptop",
  backpack: "https://www.amazon.com/s?k=backpack",
  handbag: "https://www.amazon.com/s?k=handbag",
  book: "https://www.amazon.com/s?k=book",
  chair: "https://www.amazon.com/s?k=chair",
  tv: "https://www.amazon.com/s?k=television",
};

export default function App() {
  const [model, setModel] = useState(null);
  const [inputMode, setInputMode] = useState(null); // "webcam", "video", "
}