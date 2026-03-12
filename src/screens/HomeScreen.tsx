import React, { useEffect, useLayoutEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, RefreshControl } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootState, AppDispatch } from '../store/store';
import { getRandomQuote, toggleFavorite, loadSavedFavorites } from '../store/quotesSlice';
import GradientBackground from '../components/GradientBackground';
import QuoteCard from '../components/QuoteCard';
import LoadingIndicator from '../components/LoadingIndicator';
import { colors } from '../styles/colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
    navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { quote, favorites, loading, error } = useSelector(
        (state: RootState) => state.quotes
    );

    useEffect(() => {
        dispatch(loadSavedFavorites());
        dispatch(getRandomQuote());
    }, [dispatch]);

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity
                    onPress={() => navigation.navigate('Favorites')}
                    style={styles.headerButton}
                >
                    <Icon name="heart" size={24} color={colors.primary} />
                    {favorites.length > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{favorites.length}</Text>
                        </View>
                    )}
                </TouchableOpacity>
            ),
        });
    }, [navigation, favorites.length]);

    const isFavorite = quote
        ? favorites.some((f) => f.quote === quote.quote && f.author === quote.author)
        : false;

    const handleFetchNew = () => {
        dispatch(getRandomQuote());
    };

    const handleToggleFavorite = () => {
        if (quote) {
            dispatch(toggleFavorite(quote));
        }
    };

    return (
        <GradientBackground>
            <ScrollView
                contentContainerStyle={styles.container}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={handleFetchNew} colors={[colors.primary]} />
                }
            >
                <View style={styles.content}>
                    <Text style={styles.welcomeText}>Morning Inspiration</Text>
                    <Text style={styles.dateText}>
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </Text>

                    {loading && !quote ? (
                        <LoadingIndicator />
                    ) : error ? (
                        <View style={styles.errorContainer}>
                            <Text style={styles.errorText}>{error}</Text>
                            <TouchableOpacity style={styles.retryButton} onPress={handleFetchNew}>
                                <Text style={styles.retryText}>Retry</Text>
                            </TouchableOpacity>
                        </View>
                    ) : quote ? (
                        <QuoteCard
                            quote={quote}
                            isFavorite={isFavorite}
                            onToggleFavorite={handleToggleFavorite}
                        />
                    ) : null}

                    <TouchableOpacity
                        style={styles.newQuoteButton}
                        onPress={handleFetchNew}
                        disabled={loading}
                    >
                        <Icon name="refresh" size={20} color={colors.white} style={styles.buttonIcon} />
                        <Text style={styles.buttonText}>New Inspiration</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    content: {
        alignItems: 'center',
        paddingVertical: 40,
    },
    welcomeText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.white,
        textAlign: 'center',
    },
    dateText: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.7)',
        marginBottom: 30,
        textAlign: 'center',
    },
    headerButton: {
        marginRight: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    badge: {
        position: 'absolute',
        right: -8,
        top: -8,
        backgroundColor: colors.secondary,
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colors.white,
    },
    badgeText: {
        color: colors.white,
        fontSize: 10,
        fontWeight: 'bold',
    },
    newQuoteButton: {
        flexDirection: 'row',
        backgroundColor: colors.primary,
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 30,
        marginTop: 20,
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    buttonIcon: {
        marginRight: 10,
    },
    buttonText: {
        color: colors.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    errorContainer: {
        padding: 30,
        alignItems: 'center',
    },
    errorText: {
        color: colors.white,
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 20,
    },
    retryButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    retryText: {
        color: colors.white,
        fontWeight: 'bold',
    },
});

export default HomeScreen;
