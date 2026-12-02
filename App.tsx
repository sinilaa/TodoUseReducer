import { StatusBar } from 'expo-status-bar'
import { FlatList, StyleSheet, Text } from 'react-native'
import type { Task } from './types/todo'
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context'
import TodoList from './components/TodoList'
import AddTodo from './components/AddTodo'
import useTodos from './hooks/useTodos'

export default function App() {
  // Get the tasks and the functions that add, finish, and delete them
  const {tasks, addTodo, toggleTodo, deleteTodo} = useTodos()

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Todo List</Text>

        <AddTodo addTodo={addTodo} />

        {/* Show each task and connect its buttons to the task functions */}
        <FlatList<Task>
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TodoList
              item={item}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
            />
          )}
        />

        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  }
})