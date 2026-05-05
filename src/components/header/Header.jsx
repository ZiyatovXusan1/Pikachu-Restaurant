import React, { useState } from "react";
import {
  BillsCont,
  ClickedItem,
  ClickedStyle,
  Container,
  Flex,
  FlexBill,
  FlexMain,
  HeaderStyle,
  ItemsCont,
  ItemStyle,
  MainStyle,
  RightSide,
  Total,
} from "./Header.styled";
import homeIgm from "../../assets/homeimg.png";
import historyImg from "../../assets/history.png";
import menuImg from "../../assets/menuImg.png";
import settingsImg from "../../assets/settingsImg.png";
import ParamsImg from "../../assets/ParamsImg.png";
import burgerImg from "../../assets/burger.jfif";

function Header() {
  const [clickedItem, setClickedItem] = useState([]);
  const [items] = useState([
    {
      id: 1,
      img: burgerImg,
      title: "Original Burger",
      price: 5.99,
      count: "11 items",
    },
    {
      id: 2,
      img: burgerImg,
      title: "Original Burger",
      price: 6.99,
      count: "11 items",
    },
    {
      id: 3,
      img: burgerImg,
      title: "Original Burger",
      price: 50.6,
      count: "11 items",
    },
    {
      id: 4,
      img: burgerImg,
      title: "Original Burger",
      price: 4.48,
      count: "11 items",
    },
    {
      id: 5,
      img: burgerImg,
      title: "Original Burger",
      price: 8.15,
      count: "11 items",
    },
    {
      id: 6,
      img: burgerImg,
      title: "Original Burger",
      price: 9.99,
      count: "11 items",
    },
    {
      id: 7,
      img: burgerImg,
      title: "Original Burger",
      price: 11.5,
      count: "11 items",
    },
    {
      id: 8,
      img: burgerImg,
      title: "Original Burger",
      price: 7.4,
      count: "11 items",
    },
  ]);
  const total = clickedItem.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  return (
    <div>
      <Container>
        <HeaderStyle>
          <h1>Pas Food</h1>
          <br />
          <br />
          <Flex>
            <img src={homeIgm} alt="" />
            <h2>Home</h2>
          </Flex>
          <br />
          <br />
          <Flex>
            <img src={menuImg} alt="" />
            <h2>Menu</h2>
          </Flex>
          <br />
          <br />
          <Flex>
            <img src={historyImg} alt="" />
            <h2>History</h2>
          </Flex>
          <br />
          <br />
          <Flex>
            <img src={ParamsImg} alt="" />
            <h2>Promos</h2>
          </Flex>
          <br />
          <br />
          <Flex>
            <img src={settingsImg} alt="" />
            <h2>Settings</h2>
          </Flex>
        </HeaderStyle>
        <MainStyle>
          <div>
            <FlexMain>
              <div>
                <h1>Pikachu Restaurant</h1>
                <p>Augustus 21, 2022</p>
              </div>
              <input type="text" placeholder="Search Menu Here" />
            </FlexMain>
          </div>
          <br />
          <br />
          <ItemsCont>
            {items.map((item, index) => (
              <ItemStyle key={index}>
                <img src={item.img} alt="" />
                <h1>{item.title}</h1>
                <br />
                <div className="flex">
                  <h2>${item.price}</h2>
                  <p>{item.count}</p>
                </div>
                
                <button
                  onClick={() => {
                    setClickedItem((prev) => {
                      const exist = prev.find((i) => i.id === item.id);

                      if (exist) {
                        return prev.map((i) =>
                          i.id === item.id ? { ...i, qty: i.qty + 1 } : i,
                        );
                      }

                      return [...prev, { ...item, qty: 1 }];
                    });
                  }}
                >
                  Add To Card
                </button>
              </ItemStyle>
            ))}
          </ItemsCont>
        </MainStyle>
        <RightSide>
        <BillsCont>
          <FlexBill>
            <div>
              <h1>Order</h1>
              <p>Table 31</p>
            </div>
            <button>Add-on</button>
          </FlexBill>
          <ClickedItem>
            {clickedItem.map((item, index) => (
              <ClickedStyle key={index}>
                <img src={item.img} alt="" />

                <div className="info">
                  <h1>{item.title}</h1>
                  <span>Extra Sauce</span>
                </div>

                <div className="flex">
                  <p>${item.price}</p>
                  <h3>{item.qty}X</h3>
                </div>
              </ClickedStyle>
            ))}
          </ClickedItem>
        </BillsCont>
        <Total>
          <div className="row">
            <p>Sub Total</p>
            <h3>${total.toFixed(2)}</h3>
          </div>

          <div className="line"></div>

          <div className="row total">
            <p>Total</p>
            <h2>${total.toFixed(2)}</h2>
          </div>

          <button>Print bills</button>
        </Total>
        </RightSide>
      </Container>
    </div>
  );
}

export default Header;
