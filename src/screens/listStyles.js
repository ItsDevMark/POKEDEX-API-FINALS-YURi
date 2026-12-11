import { StyleSheet } from 'react-native';

// Both list screens share the same design.
export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  contentWrapper: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  searchBar: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1f2937',
    marginBottom: 12,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  pokemonThumbnail: {
    width: 48,
    height: 48,
  },
  nameContainer: {
    flex: 1,
    marginLeft: 12,
  },
  pokemonNumber: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  pokemonTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  arrowIcon: {
    fontSize: 30,
    color: '#9ca3af',
    fontWeight: '700',
  },
  noResultsText: {
    textAlign: 'center',
    color: '#9ca3af',
    marginTop: 20,
    fontSize: 14,
  },
  tabs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderColor: '#e5e7eb',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: 'red',
    borderColor: 'red',
  },
  tabText: {
    color: '#4b5563',
    fontSize: 14,
    fontWeight: '700',
  },
  activeTabText: {
    color: '#ffffff',
  },
  favoriteIcon: {
    color: '#eab308',
    fontSize: 20,
    marginRight: 10,
  },
  messageBox: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  retryButton: {
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 12,
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
