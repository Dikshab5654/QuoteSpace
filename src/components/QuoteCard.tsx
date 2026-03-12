import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Share } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Quote } from '../types/Quote';
import { colors } from '../styles/colors';

interface Props {
    quote: Quote;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}

const QuoteCard: React.FC<Props> = ({ quote, isFavorite, onToggleFavorite }) => {
    const handleShare = async () => {
        try {
            await Share.share({
                message: `"${quote.quote}" - ${quote.author}`,
            });
        } catch (error) {
            console.error('Error sharing quote:', error);
        }
    };

    return (
        <View style={styles.card}>
            <Icon name="quote" size={30} color={colors.primary} style={styles.quoteIcon} />
            <Text style={styles.quoteText}>{quote.quote}</Text>
            <View style={styles.footer}>
                <View>
                    <Text style={styles.authorText}>- {quote.author}</Text>
                    <Text style={styles.categoryText}>{quote.category}</Text>
                </View>
                <View style={styles.actions}>
                    <TouchableOpacity onPress={handleShare} style={styles.actionButton}>
                        <Icon name="share-outline" size={24} color={colors.primary} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onToggleFavorite} style={styles.actionButton}>
                        <Icon
                            name={isFavorite ? 'heart' : 'heart-outline'}
                            size={28}
                            color={isFavorite ? colors.heart : colors.textLight}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        borderRadius: 20,
        padding: 25,
        marginHorizontal: 20,
        marginVertical: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 8,
    },
    quoteIcon: {
        marginBottom: 10,
        opacity: 0.3,
    },
    quoteText: {
        fontSize: 20,
        color: colors.text,
        fontStyle: 'italic',
        lineHeight: 28,
        textAlign: 'center',
        fontWeight: '500',
    },
    footer: {
        marginTop: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
        paddingTop: 15,
    },
    authorText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.text,
    },
    categoryText: {
        fontSize: 12,
        color: colors.primary,
        fontWeight: '600',
        marginTop: 2,
        textTransform: 'uppercase',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButton: {
        marginLeft: 15,
    },
});

export default QuoteCard;
