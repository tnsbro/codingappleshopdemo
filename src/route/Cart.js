import { Table, Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux';
import { changeName, changeAge, changeCount, delItem } from '../store';

function Cart() {

    let cart = useSelector((state) => state)
    let dispatch = useDispatch()

    return (
        <div>
            {cart.user.name}의 장바구니
            <Table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>상품명</th>
                        <th>수량</th>
                        <th>변경하기</th>
                    </tr>
                </thead>
                <tbody>
                {
                    cart.stock.map((a, i) => {
                        return (
                           <tr key={i}>
                            <td>{i+1}</td>
                            <td>{a.name}</td>
                            <td>{a.count}</td>
                            <td><button className='btn btn-dark' onClick={() => {
                                dispatch(changeCount(a.id))
                            }}>+</button><button onClick={()=>{dispatch(delItem(a.id))}} className='btn btn-outline-dark'>삭제</button></td>
                        </tr> 
                        )
                    })
                }
                </tbody>

            </Table>
        </div>
    )

}

export default Cart;