import { StyleSheet } from 'react-native';
import { COLORS } from './colors';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FD' }, // Softer background
  
  // 1. UPDATE MODERN HEADER (Higher Z-Index)
  modernHeader: {
    backgroundColor: COLORS.primary,
    padding: 25,
    paddingTop: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // REMOVED: marginBottom: 10 (No overlap)
    // REMOVED: elevation/zIndex complexity
  },

  welcomeText: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  usernameText: { color: 'white', fontSize: 24, fontWeight: 'bold' },

  // 2. UPDATE LOGOUT BUTTON (Add Z-Index here too!)
  logoutBtn: { 
    backgroundColor: 'rgba(255,255,255,0.2)', 
    padding: 10, 
    borderRadius: 12,
    zIndex: 101, // <--- ADD THIS (Must be higher than header)
    elevation: 11, // <--- ADD THIS
  },

  // 🔍 Search
 searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: 'white', 
    marginHorizontal: 20, 
    marginTop: 20, // CHANGED: Positive margin (pushes it down instead of pulling up)
    marginBottom: 15, 
    padding: 12, 
    borderRadius: 15, 
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 5,
    borderWidth: 1, // Add a thin border so it pops out without overlap
    borderColor: '#eee'
  },
  searchInput: { flex: 1, fontSize: 16, color: '#333' },

  // 🏷️ Filter Chips
  filterChip: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'white', paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#eee',
    height: 36,
  },
  filterChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterText: { fontSize: 13, fontWeight: '600', color: '#666' },
  filterTextActive: { color: 'white' },

  // 📦 Modern Cards
  card: { 
    flexDirection: 'row', backgroundColor: 'white', marginBottom: 12, borderRadius: 16, padding: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 
  },
  cardLeft: { marginRight: 15, justifyContent: 'center' },
  iconBox: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  cardContent: { flex: 1, justifyContent: 'center' },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#2c3e50', flex: 1 },
  statusPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  cardLoc: { fontSize: 13, color: '#7f8c8d', marginBottom: 4 },
  timeText: { fontSize: 11, color: '#bdc3c7', fontWeight: '500' },

  // FAB
  fab: { 
    position: 'absolute', bottom: 30, right: 25, 
    backgroundColor: COLORS.accent, width: 56, height: 56, borderRadius: 28, 
    justifyContent: 'center', alignItems: 'center', elevation: 8,
    shadowColor: COLORS.accent, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5
  },

  // Detail & Form Screens
  detailContainer: { flex: 1, padding: 20 },
  detailHeader: { marginBottom: 20 },
  detailTitle: { fontSize: 26, fontWeight: 'bold', color: COLORS.primary },
  detailStatus: { fontSize: 18, fontWeight: 'bold', marginTop: 5 },
  detailCard: { backgroundColor: 'white', padding: 20, borderRadius: 15, elevation: 3 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  detailText: { marginLeft: 10, fontSize: 16, color: '#444' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 15 },
  descriptionLabel: { fontSize: 12, fontWeight: 'bold', color: '#999', marginBottom: 5 },
  descriptionText: { fontSize: 16, lineHeight: 24, color: '#333' },
  deleteBtn: { marginTop: 30, backgroundColor: '#ffebee', padding: 15, borderRadius: 10, alignItems: 'center' },
  deleteBtnText: { color: COLORS.accent, fontWeight: 'bold' },

  formContainer: { flex: 1, padding: 20, backgroundColor: 'white' },
  formHeader: { fontSize: 24, fontWeight: 'bold', color: COLORS.primary, marginBottom: 20 },
  typeSelector: { flexDirection: 'row', marginBottom: 20 },
  typeBtn: { flex: 1, padding: 15, alignItems: 'center', borderWidth: 1, borderColor: '#eee', borderRadius: 10, marginRight: 5 },
  typeText: { fontWeight: 'bold', color: '#999' },
  input: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#eee' },
  catChip: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 20, borderWidth: 1, borderColor: '#eee', marginRight: 8, marginBottom: 8 },
  catText: { fontSize: 12, fontWeight: 'bold', color: '#666' },
  submitBtn: { backgroundColor: COLORS.primary, padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  submitBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },

  emptyContainer: { alignItems: 'center', marginTop: 60, opacity: 0.5 },
  emptyText: { marginTop: 10, color: '#999', fontSize: 16 }
});