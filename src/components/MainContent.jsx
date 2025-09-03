import React from "react";
import Card from "./Card";
import products from "./products/products";
import Product from "./products/Product";
import todosData from "./todo/todosData";
import TodoItem from "./todo/TodoItem";
import Counter from "./counter/Counter";
import Board from "./tictactoe/TicTacToe";



function MainContent() {
  const name = "Paty";
  const lastname = "chavez";
  const text = ", Hello" + " " + name;
  const styles = {};

  function timeOfDay() {
    let greetings = "";
    const day = new Date();
    const hours = day.getHours();
    if (hours < 12) {
      greetings = "good morning";
      styles.color = "#04756F";
    } else if (hours >= 12 && hours < 15) {
      greetings = "good afternoon";
      styles.color = "#8914A3";
    } else {
      greetings = "good night";
      styles.color = "#D90000";
    }
    return greetings;
  }

  const listProducts= products.map(item =>{
    return <Product key={item.id} product={item}/>
  })

  const todoItems=todosData.map(item=> <TodoItem key={item.id} item={item}/>)

  console.log(todoItems)



  return (
    <>
      <main className="mainContent">
        This is the main container
        <span className="mainName">{`${name} ${lastname} ${text}`}</span>
        <span style={styles}>{` ${timeOfDay()}`}</span>
      </main>
      <div className="card-main-container">
        <Card
          img="https://images.pexels.com/photos/1183434/pexels-photo-1183434.jpeg"
          name="gatito se parece a Sonic de Leo"
          phone="33 33 11 55 26"
          email="gatito1@.com"
        />
        <Card
          img="https://images.pexels.com/photos/4697568/pexels-photo-4697568.jpeg"
          name="gatito 1"
          phone="33 33 11 55 26"
          email="gatito1@.com"
        />
        <Card
          img="https://images.pexels.com/photos/32689831/pexels-photo-32689831.jpeg"
          name="sonic de Leo"
          phone="33 33 11 55 26"
          email="gatito1@.com"
        />
        <Card
          img="https://images.pexels.com/photos/29566313/pexels-photo-29566313.jpeg"
          name="sonic de Leo"
          phone="33 33 11 55 26"
          email="gatito1@.com"
        />
        <Card
          img="https://images.pexels.com/photos/6404122/pexels-photo-6404122.jpeg"
          name="sonic de Leo"
          phone="33 33 11 55 26"
          email="gatito1@.com"
        />
        <Card
          img="https://images.pexels.com/photos/4299544/pexels-photo-4299544.jpeg"
          name="sonic de Leo"
          phone="33 33 11 55 26"
          email="gatito1@.com"
        />
      </div>
      {listProducts}
      <div className="todo-list">

        {todoItems}

        {/* <TodoItem />
        <TodoItem />
        <TodoItem />
        <TodoItem /> */}

      </div>
      <Counter/>
      <Counter/>
      <Board/>
    </>
  );
}

export default MainContent;
