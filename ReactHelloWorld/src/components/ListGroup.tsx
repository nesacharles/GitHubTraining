import { MouseEvent, useState } from "react";

interface Props {
  items: string[];
  heading: string;
  onSelectItem: (item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: Props) {
  //const items = ["Parker", "Littleton", "Aurora", "Highland Ranch"];
  //event handler
  const handleClick = (event: MouseEvent) => console.log(event);
  //let selectedIndex = 0;
  const [selectedIndex, setSelectedIndex] = useState(-1);
  //arr[0] =

  return (
    //<div><h1>{heading}</h1></div>
    //<h1>{heading}</h1>
    <ul className="list-group">
      {items.map((item, index) => (
        <li
          onClick={() => {
            setSelectedIndex(index);
            onSelectItem(item);
          }}
          key={item}
          className={
            selectedIndex === index
              ? "list-group-item active"
              : "list-group-item"
          }
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default ListGroup;
