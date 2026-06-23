import { useSelector } from 'react-redux';


function Watched() {
    let lists = JSON.parse(localStorage.getItem('watched'));
    let shoes = useSelector((state) => state.shoes);
    let len = lists.length;
    return (
        <>
            {
                lists.map((a, i) => {
                    let shoe = shoes.find((e) => e.id === lists[len-i-1]);
                    return (
                        <WatchItem shoe={shoe} />
                    )
            })
        }
        </>
    )
}

function WatchItem(props) {
    return (
        <div>
            {props.shoe.title}
        </div>
    )
}


export default Watched;