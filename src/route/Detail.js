import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Nav } from 'react-bootstrap'
import './../App.css';
import { updateCart } from "../store";
import { useDispatch } from "react-redux";



function Detail(props) {

    let dispatch = useDispatch();

    let { id } = useParams();
    let shoe = props.shoes.find(element => element.id === parseInt(id));
    let [input, setInput] = useState(0);
    let [tab, setTab] = useState(0);
    let [fade, setFade] = useState('');

    
    let copy = JSON.parse(localStorage.getItem('watched'));
    let index = copy.findIndex((e)=>e === shoe.id);
    if (index !== -1) {
        copy.splice(index, 1);
    }
    copy.push(shoe.id);
    copy = new Set(copy);
    copy = Array.from(copy);
    localStorage.setItem('watched', JSON.stringify(copy));


    useEffect(()=>{
        let a = setTimeout(()=> { setFade('end') }, 100)
        return () => {
            clearTimeout(a);
            setFade('');
        }
    },[props.tab])

    useEffect(() => {
        if (isNaN(input)) {
            window.alert('그러지마세요');
            setInput(0);
            document.getElementById('input').value = '';

        }
    }, [input])

    return (
        <>
            <div className={'container start '+fade}>
                <div className="row">
                    <div className="col-md-6">
                        <img src={"https://codingapple1.github.io/shop/shoes" + (parseInt(id) + 1) + ".jpg"} width="100%" />
                    </div>
                    <div className="col-md-6">
                        <input onChange={(e) => { setInput(e.target.value) }} id='input'></input>
                        <h4 className="pt-5">{shoe.title}</h4>
                        <p>{shoe.content}</p>
                        <p>{shoe.price}원</p>
                        <button className="btn btn-danger" onClick={()=>{dispatch(updateCart([parseInt(id), shoe.title]))}}>주문하기</button>
                    </div>
                </div>
                <Nav variant="tabs" defaultActiveKey="link0">
                    <Nav.Item>
                        <Nav.Link eventKey="link0" onClick={() => { setTab(0); }}>버튼0</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="link1" onClick={() => { setTab(1); }}>버튼1</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="link2" onClick={() => { setTab(2); }}>버튼2</Nav.Link>
                    </Nav.Item>
                </Nav>
                <Tab tab={tab} shoes={props.shoes} />
            </div>
        </>
    )
}

function Tab({tab, shoes}) {


    let [fade, setFade] = useState('');

    useEffect(()=>{
        let a = setTimeout(()=> { setFade('end') }, 100)
        return () => {
            clearTimeout(a);
            setFade('');
        }
    },[tab])

    return (
        <div className={'start ' + fade}>
          { [<div>{shoes[0].title}</div>, <div>내용1</div>, <div>내용2</div>][tab] }
        </div>
      )
}


export default Detail;