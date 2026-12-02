import { View, StyleSheet, TouchableOpacity, Text } from "react-native"
import { Task } from "../types/todo"
import TodoItem from "./TodoItem"

interface TodoListProps {
  item: Task
  toggleTodo: (id: number) => void
  deleteTodo: (id: number) => void
}

export default function TodoList({item, toggleTodo, deleteTodo}: TodoListProps) {
  return (
    <View style={styles.todoItem}>
      {/* Show one task and give it toggle access */}
      <TodoItem todo={item} toggleTodo={toggleTodo} />
      
      <TouchableOpacity
        // Call deleteTodo with the task's id when pressed
        onPress={() => deleteTodo(item.id)} 
        style={styles.deleteButton} 
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
      
    </View>
  )
}

const styles = StyleSheet.create({
  todoItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 4,
    margin: 4,
    alignItems: 'center'
  },
    deleteButton: {
    backgroundColor: '#ffdddd',
    padding: 8,
    borderRadius: 6,
  },
    deleteText: {
    color: 'red',
  }
});
