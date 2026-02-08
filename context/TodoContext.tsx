import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Todo } from '../types';

interface TodoContextType {
    todos: Todo[];
    addTodo: (text: string) => void;
    deleteTodo: (id: string) => void;
    toggleTodo: (id: string) => void;
    isLoading: boolean;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadTodos();
    }, []);

    useEffect(() => {
        saveTodos(todos);
    }, [todos]);

    const loadTodos = async () => {
        try {
            const storedTodos = await AsyncStorage.getItem('@todos');
            if (storedTodos) {
                setTodos(JSON.parse(storedTodos));
            }
        } catch (e) {
            console.error('Failed to load todos', e);
        } finally {
            setIsLoading(false);
        }
    };

    const saveTodos = async (newTodos: Todo[]) => {
        try {
            // Only save if not loading to avoid overwriting with empty on initial load race conditions (though useEffect dependency handles this mostly, careful logic is good)
            if (!isLoading) {
                await AsyncStorage.setItem('@todos', JSON.stringify(newTodos));
            }
        } catch (e) {
            console.error('Failed to save todos', e);
        }
    };

    const addTodo = (text: string) => {
        const newTodo: Todo = {
            id: Date.now().toString(),
            text,
            completed: false,
            createdAt: Date.now(),
        };
        setTodos((prev) => [newTodo, ...prev]);
    };

    const deleteTodo = (id: string) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };

    const toggleTodo = (id: string) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    return (
        <TodoContext.Provider value={{ todos, addTodo, deleteTodo, toggleTodo, isLoading }}>
            {children}
        </TodoContext.Provider>
    );
};

export const useTodos = () => {
    const context = useContext(TodoContext);
    if (!context) {
        throw new Error('useTodos must be used within a TodoProvider');
    }
    return context;
};
