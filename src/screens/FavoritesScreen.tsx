import React from 'react';
import { StyleSheet, View, Text, FlatList } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { toggleFavorite } from '../store/quotesSlice';
import QuoteCard from '../components/QuoteCard';
import { colors } from '../styles/colors';
import Icon from 'react-native-vector-icons/Ionicons';

const FavoritesScreen: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { favorites } = useSelector((state: RootState) => state.quotes);

    const renderEmpty = () => (
        <View style={styles.emptyContainer}>
            <Icon name="heart-dislike-outline" size={80} color={colors.textLight} style={{ opacity: 0.3 }} />
            <Text style={styles.emptyText}>No favorites yet.</Text>
            <Text style={styles.emptySubText}>Save some quotes to see them here!</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={favorites}
                keyExtractor={(item) => item.quote + item.author}
                renderItem={({ item }) => (
                    <QuoteCard
                        quote={item}
                        isFavorite={true}
                        onToggleFavorite={() => dispatch(toggleFavorite(item))}
                    />
                )}
                ListEmptyComponent={renderEmpty}
                contentContainerStyle={favorites.length === 0 ? styles.listEmpty : styles.listContent}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    listContent: {
        paddingVertical: 10,
    },
    listEmpty: {
        flex: 1,
        justifyContent: 'center',
    },
    emptyContainer: {
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.text,
        marginTop: 20,
    },
    emptySubText: {
        fontSize: 16,
        color: colors.textLight,
        marginTop: 10,
        textAlign: 'center',
    },
});

export default FavoritesScreen;
