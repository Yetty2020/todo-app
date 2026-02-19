import React, {useRef} from 'react';
import { TodoItem } from './InputForm';
import { MdRadioButtonUnchecked, MdOutlineCheckCircle } from 'react-icons/md';
import { RxCross1 } from 'react-icons/rx';
import { useDrag, useDrop, DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { RxDragHandleHorizontal } from 'react-icons/rx'; // 

interface ItemListProps {
  items: TodoItem[];
  onToggleCompleted: (id: number) => void;
  onDeleteItem: (id: number) => void;
  onReorderItems: (items: TodoItem[]) => void;
}

const DraggableItem: React.FC<{
  item: TodoItem;
  index: number;
  moveItem: (dragIndex: number, hoverIndex: number) => void;
  onToggleCompleted: (id: number) => void;
  onDeleteItem: (id: number) => void;
}> = ({ item, index, moveItem, onToggleCompleted, onDeleteItem }) => {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: 'ITEM',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(), // Track if the item is being dragged
    }),
  });

  const [, drop] = useDrop({
    accept: 'ITEM',
    hover: (draggedItem: { index: number }) => {
      if (draggedItem.index !== index) {
        moveItem(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  // Combine drag and drop refs
  drag(drop(ref));

  return (
    <div
      ref={ref}
      className={`flex items-center group ${isDragging ? 'opacity-50' : ''} border-b bg-white border-gray-300 dark:bg-[var(--very-light-greyish-blue)] `} 
      key={item.id}
    >
      <div className="flex items-center space-between py-3 px-5 w-full rounded-sm">
      {isDragging ? (
          <RxDragHandleHorizontal className="cursor-move text-gray-500" /> // Show hamburger menu during drag
        ) : item.completed ? (
          <MdOutlineCheckCircle
            onClick={() => onToggleCompleted(item.id)}
            className="cursor-pointer text-xl "
          />
        ) : (
          <MdRadioButtonUnchecked
            onClick={() => onToggleCompleted(item.id)}
            className="cursor-pointer text-xl"
          />
        )}
        <li
          style={{
            textDecoration: item.completed ? 'line-through' : 'none',
            marginLeft: '8px',
          }} className='text-[(--very-very-Dark-greyish-blue)]'
        >
          {item.text}
        </li>
      </div>
      <RxCross1
        onClick={() => onDeleteItem(item.id)}
        className="cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity mr-6"
      />
    </div>
  );
};

const ItemList: React.FC<ItemListProps> = ({
  items,
  onToggleCompleted,
  onDeleteItem,
  onReorderItems,
}) => {
  const moveItem = (dragIndex: number, hoverIndex: number) => {
    const draggedItem = items[dragIndex];
    const newItems = [...items];
    newItems.splice(dragIndex, 1);
    newItems.splice(hoverIndex, 0, draggedItem);
    onReorderItems(newItems); // Call the parent function to update the state
  };

  return (
    <div>
      {items.length === 0 ? (
        <p>Nothing to do?</p>
      ) : (
        <DndProvider backend={HTML5Backend}>
          <ul>
            {items.map((item, index) => (
              <DraggableItem
                key={item.id}
                item={item}
                index={index}
                moveItem={moveItem}
                onToggleCompleted={onToggleCompleted}
                onDeleteItem={onDeleteItem}
              />
            ))}
          </ul>
        </DndProvider>
      )}
    </div>
  );
};

export default ItemList;