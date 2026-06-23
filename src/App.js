/* eslint-disable */

import './App.css';
import { Button, Navbar, Container, Nav, useAccordionButton } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { Route, Routes, Link, useNavigate, Outlet, json } from 'react-router-dom';
import { About, Roading } from './component.js';
import axios from 'axios';
import Detail from './route/Detail.js';
import Cart from './route/Cart.js'
import { addShoes } from './store.js';
import { useDispatch, useSelector } from 'react-redux';
import Watched from './route/watched.js';
import { useQuery } from 'react-query';





function App() {

  let result = useQuery('작명', () => {
    axios.get('https://codingapple1.github.io/userdata.json')
    .then((a) => {
      return a.data
    })
  })



  let shoes = useSelector((state) => state.shoes)

  useEffect(() => {
    if (localStorage.getItem('watched')) {
      null
    } else {
      localStorage.setItem('watched', JSON.stringify([]))
    }
  })

  let navigate = useNavigate();
  let [cart, setCart] = useState();

  return (
    <div className="App">

      <Navbar bg="light" data-bs-theme="light">
        <Container>
          <Navbar.Brand href="#home">TnsbroShop</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link onClick={() => { navigate('/') }}>Home</Nav.Link>
            <Nav.Link>Item</Nav.Link>
            <Nav.Link onClick={() => { navigate('/cart') }}>Cart</Nav.Link>
            <Nav.Link onClick={() => { navigate('/watched') }}>Watched</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Routes>

        <Route path='/' element={<Main />} />
        <Route path='/detail/:id' element={<Detail shoes={shoes} />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/watched' element={<Watched />} />



        <Route path='/about' element={<About />}>
          <Route path='member' element={<div>멤버임</div>} />
          <Route path='location' element={<div>위치정보임</div>} />
        </Route>

        <Route path='/event' element={<div><h4>오늘의 이벤트</h4><Outlet /></div>}>
          <Route path='one' element={<p>첫 주문시 양배추즙 서비스</p>} />
          <Route path='two' element={<p>생일기념 쿠폰받기</p>} />
        </Route>


        <Route path='*' element={<div>없는 페이지요</div>} />
      </Routes>
      {
              result.isLoading ? '로딩중' : result.data.name
      }

    </div>
  );
}

function Shoes(props) {

  let navigate = useNavigate();

  let detail_url = '/detail/' + String(props.num);

  return (
    <div className='col-md-4' key={props.num} onClick={() => { navigate(detail_url) }}>
      <img src={"https://codingapple1.github.io/shop/shoes" + (props.num + 1) + ".jpg"} width="70%" />
      <h4>{props.data.title}</h4>
      <p>{props.data.price}원</p>
    </div>
  )
}


function Main() {

  let shoes = useSelector((state) => state.shoes)
  let [count, setCount] = useState(2);
  let [road, setRoad] = useState(0);
  let dispatch = useDispatch();



  return (
    <>
      <div className='main-bg'></div>
      <div className='container'>
        <div className='row'>
          {
            shoes.map((a, i) => {
              return (
                <Shoes data={shoes[i]} num={i} />
              )
            })
          }
        </div>

        {
          road ? <Roading /> : null
        }

        {
          count == 0 ? null :
            <button onClick={() => {
              setRoad(1);
              let url = "https://codingapple1.github.io/shop/data" + (count) + ".json"
              console.log(url)
              axios.get(url).then((result) => {
                let copy = result.data;
                dispatch(addShoes(copy));
                if (count == 2) {
                  setCount(count + 1);
                } else {
                  setCount(0);
                }
                setRoad(0);
              })
                .catch(() => {
                  console.log('실패함')
                  setRoad(0);
                })
            }}>더보기</button>
        }

      </div>
    </>
  )
}

export default App;
