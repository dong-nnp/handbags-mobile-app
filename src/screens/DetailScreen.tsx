import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getProductById } from '../services/productApi';
import { theme } from '../theme/theme';
import { Handbag, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const feedback = [
  {
    id: '1',
    author: 'Mia Laurent',
    rating: 5,
    comment: 'Beautiful texture and a very polished finish.',
  },
  {
    id: '2',
    author: 'An Tran',
    rating: 5,
    comment: 'Looks premium in person and holds shape well.',
  },
  {
    id: '3',
    author: 'Sofia Chen',
    rating: 4,
    comment: 'Elegant and compact, best for evening outfits.',
  },
];

export function DetailScreen({ navigation, route }: Props) {
  const [product, setProduct] = useState<Handbag | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getProductById(route.params.handbagId)
      .then(setProduct)
      .catch(() => setError('Could not load this handbag.'))
      .finally(() => setLoading(false));
  }, [route.params.handbagId]);

  const groupedRatings = useMemo(() => {
    return feedback.reduce<Record<number, number>>((result, item) => {
      result[item.rating] = (result[item.rating] || 0) + 1;
      return result;
    }, {});
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator color={theme.colors.primary} />
      </SafeAreaView>
    );
  }

  if (error || !product) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>{error || 'Product not found.'}</Text>
        <Pressable style={styles.darkButton} onPress={() => navigation.goBack()}>
          <Text style={styles.darkButtonText}>Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const isLimited = product.percentOff === 0;

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageStage}>
          <Image source={{ uri: product.uri }} style={styles.heroImage} />

          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <AntDesign name="arrow-left" size={20} color={theme.colors.primary} />
          </Pressable>

          <Pressable style={styles.favoriteButton}>
            <FontAwesome name="heart-o" size={18} color={theme.colors.primary} />
          </Pressable>

          <View style={[styles.statusBadge, isLimited && styles.limitedBadge]}>
            <Text style={[styles.statusText, isLimited && styles.limitedText]}>
              {isLimited ? 'LIMITED EDITION' : `${Math.round(product.percentOff * 100)}% OFF`}
            </Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.name}>{product.handbagName}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${Number(product.cost).toLocaleString('en-US')}</Text>
            {!product.gender && <Text style={styles.genderBadge}>MEN</Text>}
          </View>

          <View style={styles.chipRow}>
            <Text style={styles.chip}>{product.category}</Text>
            {product.color.map((color) => (
              <Text key={color} style={styles.chip}>
                {color}
              </Text>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <Text style={styles.bodyText}>
              A refined luxury piece selected for structure, material presence, and everyday polish.
              Designed for collectors who prefer quiet details over loud branding.
            </Text>
          </View>

          <View style={styles.infoGrid}>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>AUTHENTIC</Text>
              <Text style={styles.infoValue}>Verified</Text>
            </View>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>SHIPPING</Text>
              <Text style={styles.infoValue}>Express</Text>
            </View>
          </View>

          {/* <View style={styles.section}>
            <Text style={styles.sectionTitle}>Feedback</Text>

            {Object.entries(groupedRatings)
              .sort((a, b) => Number(b[0]) - Number(a[0]))
              .map(([rating, count]) => (
                <Text key={rating} style={styles.ratingGroup}>
                  {'★'.repeat(Number(rating))} {count} review{count > 1 ? 's' : ''}
                </Text>
              ))}

            {feedback.map((item) => (
              <View key={item.id} style={styles.comment}>
                <Text style={styles.commentAuthor}>{item.author}</Text>
                <Text style={styles.commentStars}>{'★'.repeat(item.rating)}</Text>
                <Text style={styles.bodyText}>{item.comment}</Text>
              </View>
            ))}
          </View> */}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.darkButton}>
          <Text style={styles.darkButtonText}>Add to Favorite</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  centerScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.page,
    backgroundColor: theme.colors.background,
  },
  imageStage: {
    minHeight: 430,
    backgroundColor: '#f5f3f3',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  heroImage: {
    width: '92%',
    height: 330,
    resizeMode: 'contain',
  },
  backButton: {
    position: 'absolute',
    top: 16,
    left: theme.spacing.page,
    width: 44,
    height: 44,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    top: 16,
    right: theme.spacing.page,
    width: 44,
    height: 44,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBadge: {
    position: 'absolute',
    left: theme.spacing.page,
    bottom: theme.spacing.page,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  limitedBadge: {
    backgroundColor: theme.colors.gold,
  },
  statusText: {
    color: theme.colors.gold,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  limitedText: {
    color: theme.colors.primary,
  },
  content: {
    padding: theme.spacing.page,
    paddingBottom: 120,
  },
  brand: {
    color: theme.colors.gold,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  name: {
    color: theme.colors.primary,
    fontSize: 31,
    fontWeight: '800',
    lineHeight: 38,
    marginTop: theme.spacing.sm,
  },
  priceRow: {
    marginTop: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    color: theme.colors.primary,
    fontSize: 24,
    fontWeight: '800',
  },
  genderBadge: {
    color: theme.colors.card,
    backgroundColor: theme.colors.danger,
    borderRadius: theme.radius.pill,
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 11,
    fontWeight: '800',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.lg,
  },
  chip: {
    color: theme.colors.primary,
    backgroundColor: '#f5f3f3',
    borderRadius: theme.radius.pill,
    overflow: 'hidden',
    paddingHorizontal: 14,
    paddingVertical: 9,
    fontSize: 13,
    fontWeight: '600',
  },
  section: {
    marginTop: theme.spacing.xl,
  },
  sectionTitle: {
    color: theme.colors.primary,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: theme.spacing.sm,
  },
  bodyText: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 22,
  },
  infoGrid: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.xl,
  },
  infoBox: {
    flex: 1,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  infoLabel: {
    color: theme.colors.muted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  infoValue: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 6,
  },
  ratingGroup: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  comment: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  commentAuthor: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  commentStars: {
    color: theme.colors.gold,
    marginVertical: 4,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: theme.spacing.page,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  darkButton: {
    height: 54,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkButtonText: {
    color: theme.colors.card,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  errorText: {
    color: theme.colors.danger,
    fontSize: 16,
    marginBottom: theme.spacing.md,
  },
});
