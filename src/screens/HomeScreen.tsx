import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchBar } from '../components/SearchBar';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Foundation from '@expo/vector-icons/Foundation';
import { useNavigation } from '@react-navigation/native';
import { getProducts } from '../services/productApi';
import { Handbag } from '../types';
import { useEffect, useState } from 'react';

export function HomeScreen() {
  const [products, setProducts] = useState<Handbag[]>([]);
  const navigation = useNavigation<any>();

  useEffect(() => {
    getProducts().then(setProducts).catch(console.error);
  }, []);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable>
          <FontAwesome name="bars" size={18} color={theme.colors.primary} />
        </Pressable>

        <View style={styles.headerCopy}>
          <Text style={styles.title}>Luxury Handbags</Text>
        </View>
      </View>

      <View style={styles.searchSection}>
        <SearchBar />
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.productRow}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.card, item.percentOff === 0 && styles.limitedCard]}
            onPress={() => navigation.navigate('Detail', { handbagId: item.id })}
          >
            <View style={styles.imageWrap}>
              <Image source={{ uri: item.uri }} style={styles.image} />

              <View>
                <Text>
                  {item.percentOff === 0 ? (
                    <Text style={{ color: theme.colors.gold }}>LIMITED EDITION</Text>
                  ) : (
                    <Text>
                      {' '}
                      <Foundation name="burst-sale" size={20} color="black" />{' '}
                      {Math.round(item.percentOff * 100)}% OFF
                    </Text>
                  )}
                </Text>
              </View>
            </View>

            <View style={styles.cardBody}>
              <Text style={styles.brand}>{item.brand}</Text>
              <Text style={styles.name} numberOfLines={2}>
                {item.handbagName}
              </Text>

              <View style={styles.metaRow}>
                <Text style={styles.category} numberOfLines={1}>
                  {item.category}
                </Text>
                {!item.gender && <Text style={styles.genderBadge}>MEN</Text>}
              </View>

              <Text style={styles.price}>${Number(item.cost).toLocaleString('en-US')}</Text>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.page,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  headerCopy: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
  },
  eyebrow: {
    color: theme.colors.gold,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  searchSection: {
    paddingHorizontal: theme.spacing.page,
    marginBottom: 20,
  },
  title: {
    color: theme.colors.primary,
    fontSize: 30,
    fontWeight: '700',
    marginTop: 4,
  },
  hero: {
    margin: theme.spacing.page,
    marginBottom: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.primary,
  },
  heroLabel: {
    color: theme.colors.gold,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
  },
  heroTitle: {
    color: theme.colors.card,
    fontSize: 28,
    fontWeight: '700',
    marginTop: theme.spacing.sm,
  },
  heroText: {
    color: '#e8e3d8',
    fontSize: 14,
    lineHeight: 21,
    marginTop: theme.spacing.sm,
  },
  listContent: {
    paddingHorizontal: theme.spacing.page,
    paddingBottom: 120,
  },
  sectionTitle: {
    color: theme.colors.primary,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: theme.spacing.md,
  },
  productRow: {
    gap: theme.spacing.md,
  },
  card: {
    flex: 1,
    marginBottom: theme.spacing.md,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  limitedCard: {
    borderWidth: 2,
    borderColor: theme.colors.gold,
  },
  imageWrap: {
    height: 170,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  image: {
    width: '92%',
    height: '92%',
    resizeMode: 'contain',
  },
  discountBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  limitedBadge: {
    backgroundColor: theme.colors.gold,
  },
  discountText: {
    color: theme.colors.gold,
    fontSize: 10,
    fontWeight: '700',
  },
  limitedBadgeText: {
    color: theme.colors.primary,
  },
  cardBody: {
    padding: theme.spacing.md,
  },
  brand: {
    color: theme.colors.muted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  name: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 19,
    marginTop: 6,
    minHeight: 38,
  },
  metaRow: {
    minHeight: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  category: {
    flex: 1,
    color: theme.colors.muted,
    fontSize: 12,
  },
  genderBadge: {
    color: theme.colors.card,
    backgroundColor: theme.colors.danger,
    borderRadius: theme.radius.pill,
    overflow: 'hidden',
    paddingHorizontal: 8,
    paddingVertical: 3,
    fontSize: 10,
    fontWeight: '700',
  },
  price: {
    color: theme.colors.primary,
    fontSize: 18,
    fontWeight: '700',
    marginTop: theme.spacing.md,
  },
});
