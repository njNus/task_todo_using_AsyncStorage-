import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTodos } from '../context/TodoContext';
import { Todo } from '../types';

interface TodoItemProps {
    todo: Todo;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
    const { toggleTodo, deleteTodo } = useTodos();

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.contentContainer}
                onPress={() => toggleTodo(todo.id)}
                activeOpacity={0.7}
            >
                <TouchableOpacity
                    style={[styles.checkbox, todo.completed && styles.checkboxChecked]}
                    onPress={() => toggleTodo(todo.id)}
                >
                    {todo.completed && <Ionicons name="checkmark" size={16} color="#fff" />}
                </TouchableOpacity>

                <Text style={[styles.text, todo.completed && styles.textCompleted]}>
                    {todo.text}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => deleteTodo(todo.id)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Ionicons name="trash-outline" size={20} color="#FF5C5C" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#fff',
        marginBottom: 10,
        borderRadius: 10,
        marginHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    contentContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: '#4A90E2',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    checkboxChecked: {
        backgroundColor: '#4A90E2',
        borderColor: '#4A90E2',
    },
    text: {
        fontSize: 16,
        color: '#333',
        flex: 1,
    },
    textCompleted: {
        textDecorationLine: 'line-through',
        color: '#aaa',
    },
});
