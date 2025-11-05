import { useState } from "react";
// { items : [], heading: string}
interface Props {
  items : string[];
  heading : string;
  // (items : string) => void
  onSelectItem: (item: string)=> void;
}
function ListGroup({items, heading, onSelectItem}: Props) {
    
    //Hook
    const [selectedIndex, setSelectedindex]=useState(-1);
    const getMessage = () => {
      return items.length === 0 ? <p> No item found</p> : null;;
    } 
    
    return (
    <>
        <h1>{heading}</h1>
        {getMessage()}
        {items.length === 0 && <p> No item found</p>}
        <ul className="list-group">
          {items.map ((item, index) => <li className={ selectedIndex === index ? 'list-group-item active' :'list-group-item '} 
          key={item} onClick={() => {setSelectedindex(index); onSelectItem(item)}}>{item}</li>)}
        </ul>
    </>
  );
}
export default ListGroup;
