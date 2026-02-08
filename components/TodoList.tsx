import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useTodos } from '../context/TodoContext';
import { TodoItem } from './TodoItem';

export const TodoList = () => {
    const { todos } = useTodos();

    if (todos.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No tasks yet. Add one above!</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={todos}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <TodoItem todo={item} />}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    listContent: {
        paddingBottom: 40,
        paddingTop: 10,
    },
    emptyContainer: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        color: '#999',
        fontSize: 16,
    },
});
