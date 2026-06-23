import { useContext, useEffect, useState } from "react"
import { Outlet, useParams } from "react-router-dom"
import { Nav } from 'react-bootstrap'
import axios from 'axios'
/* eslint-disable */






function About() {
    return (
        <div>
            <h4>회사정보임</h4>
            <Outlet></Outlet>
        </div>
    )
}


function Roading() {
    return (
        <div> 로딩 중입니다. </div>
    )
}

export {About, Roading};