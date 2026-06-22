import { StyleSheet, TextInput, View } from 'react-native';
import { theme } from '../theme/theme';
import EvilIcons from '@expo/vector-icons/EvilIcons';

export function SearchBar() {
  return (
    <View style={styles.searchContainer}>
      <EvilIcons name="search" size={20} color="black" />
      <TextInput
        style={styles.searchInput}
        placeholder="Search"
        placeholderTextColor={theme.colors.muted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    height: 52,
    borderRadius: theme.radius.md,
    backgroundColor: '#f5f3f3',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: theme.colors.primary,
    fontSize: 14,
  },
});
