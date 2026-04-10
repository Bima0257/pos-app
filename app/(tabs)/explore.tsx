import { useRouter } from 'expo-router';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { Transaction } from '@/constants/products';
import { useCart } from '@/context/CartContext';

function formatTime(date: Date): string {
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function TransactionCard({
  trx,
  onPress,
}: {
  trx: Transaction;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.trxCard}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.trxLeft}>
        <Text style={styles.trxId}>{trx.id}</Text>
        <Text style={styles.trxMeta}>
          {formatTime(trx.date)} · {trx.items.length} item
        </Text>
      </View>
      <View style={styles.trxRight}>
        <Text style={styles.trxTotal}>
          Rp {trx.total.toLocaleString('id-ID')}
        </Text>
        <Text style={styles.trxChevron}>›</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function ExploreScreen() {
  const router = useRouter();
  const { transactions, getTodaySales, getTodayTransactionCount } = useCart();

  const todaySales = getTodaySales();
  const todayCount = getTodayTransactionCount();
  const avgPerTrx = todayCount > 0 ? Math.round(todaySales / todayCount) : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle='light-content' backgroundColor='#1a1a2e' />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerSub}>Laporan</Text>
        <Text style={styles.headerTitle}>Riwayat Penjualan</Text>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            {/* Summary cards */}
            <Text style={styles.sectionLabel}>Ringkasan Hari Ini</Text>
            <View style={styles.summaryRow}>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>
                  Rp {todaySales.toLocaleString('id-ID')}
                </Text>
                <Text style={styles.summaryLabel}>Total Penjualan</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>{todayCount}</Text>
                <Text style={styles.summaryLabel}>Transaksi</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>
                  Rp {avgPerTrx.toLocaleString('id-ID')}
                </Text>
                <Text style={styles.summaryLabel}>Rata-rata</Text>
              </View>
            </View>

            <Text style={[styles.sectionLabel, { marginTop: 20 }]}>
              Riwayat Transaksi
            </Text>
          </>
        }
        renderItem={({ item }) => (
          <TransactionCard
            trx={item}
            onPress={() =>
              router.push({ pathname: '/modal', params: { trxId: item.id } })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🧾</Text>
            <Text style={styles.emptyText}>Belum ada transaksi hari ini</Text>
            <Text style={styles.emptySubText}>
              Transaksi akan muncul di sini setelah checkout
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const DARK = '#1a1a2e';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f0' },
  header: {
    backgroundColor: DARK,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  headerSub: { color: 'rgba(255,255,255,0.5)', fontSize: 12, marginBottom: 2 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '600' },
  content: { padding: 16 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 8,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '700',
    color: DARK,
    marginBottom: 2,
  },
  summaryLabel: {
    fontSize: 11,
    color: '#999',
  },
  trxCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
  },
  trxLeft: { flex: 1 },
  trxId: { fontSize: 13, fontWeight: '600', color: '#1a1a1a' },
  trxMeta: { fontSize: 12, color: '#999', marginTop: 2 },
  trxRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  trxTotal: { fontSize: 14, fontWeight: '700', color: DARK },
  trxChevron: { fontSize: 20, color: '#ccc' },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyIcon: { fontSize: 40, marginBottom: 12 },
  emptyText: { fontSize: 15, fontWeight: '500', color: '#555' },
  emptySubText: {
    fontSize: 13,
    color: '#aaa',
    marginTop: 4,
    textAlign: 'center',
  },
});
