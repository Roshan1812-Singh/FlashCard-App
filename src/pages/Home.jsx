import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { Card, CardContent, CardHeader, CardMedia } from "@mui/material";
import card1 from "./card1.jpg";
import './Home.css'

const Home = () => {
  return (
    <div>
      <Header />
      <div className="card1">
        <Card sx={{ background: "linear-gradient(100deg, #c3c3c3, #3c3c3c)", width: "25vw", height: "50vh"}}>
          <CardMedia src={card1}></CardMedia>
          <CardContent>
            <h2>Flashcard</h2>
            <p>
              A flashcard or flash card is a card bearing information on both
              sides, usually intended to practice and/or aid memorization.
            </p>
          </CardContent>
        </Card>
        <Card sx={{ background: "linear-gradient(100deg, #c3c3c3, #3c3c3c)", width: "25vw", height: "50vh"}}>
          <CardMedia src={card1}></CardMedia>
          <CardContent>
            <h2>Flashcard</h2>
            <p>
              A flashcard or flash card is a card bearing information on both
              sides, usually intended to practice and/or aid memorization.
            </p>
          </CardContent>
        </Card>
        <Card sx={{ background: "linear-gradient(100deg, #c3c3c3, #3c3c3c)", width: "25vw", height: "50vh"}}>
          <CardMedia src={card1}></CardMedia>
          <CardContent>
            <h2>Flashcard</h2>
            <p>
              A flashcard or flash card is a card bearing information on both
              sides, usually intended to practice and/or aid memorization.
            </p>
          </CardContent>
        </Card>        
      </div>
      <Footer />
    </div>
  );
};

export default Home;
