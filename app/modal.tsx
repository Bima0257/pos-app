import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useCart } from '@/context/CartContext';

function formatDateTime(date: Date): string {
  return date.toLocaleString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ModalScreen() {
  const router = useRouter();
  const { trxId } = useLocalSearchParams<{ trxId: string }>();
  const { transactions } = useCart();

  const trx = transactions.find((t) => t.id === trxId);

  if (!trx) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Transaksi tidak ditemukan.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Struk header */}
        <View style={styles.receiptHeader}>
          <Text style={styles.storeName}>POS Sederhana</Text>
          <Text style={styles.storeTagline}>
            Terima kasih telah berbelanja!
          </Text>
          <View style={styles.dividerDashed} />
          <Text style={styles.trxId}>{trx.id}</Text>
          <Text style={styles.trxDate}>{formatDateTime(trx.date)}</Text>
        </View>

        {/* Item list */}
        <View style={styles.receiptBody}>
          <View style={styles.dividerDashed} />
          {trx.items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <View style={styles.itemLeft}>
                <Text style={styles.itemEmoji}>{item.emoji}</Text>
                <View>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemMeta}>
                    {item.qty} × Rp {item.price.toLocaleString('id-ID')}
                  </Text>
                </View>
              </View>
              <Text style={styles.itemSubtotal}>
                Rp {(item.price * item.qty).toLocaleString('id-ID')}
              </Text>
            </View>
          ))}
          <View style={styles.dividerDashed} />

          {/* Total */}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>
              Rp {trx.total.toLocaleString('id-ID')}
            </Text>
          </View>

          <View style={styles.paidBadge}>
            <Text style={styles.paidText}>✓ LUNAS</Text>
          </View>
        </View>

        {/* Tombol tutup */}
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Text style={styles.closeBtnText}>Tutup</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const DARK = '#1a1a2e';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f0' },
  content: { padding: 20 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { color: '#aaa', fontSize: 14 },

  receiptHeader: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
    marginBottom: 8,
  },
  storeName: {
    fontSize: 20,
    fontWeight: '700',
    color: DARK,
    marginBottom: 4,
  },
  storeTagline: {
    fontSize: 13,
    color: '#999',
    marginBottom: 16,
  },
  trxId: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginTop: 12,
  },
  trxDate: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 2,
    textAlign: 'center',
  },

  receiptBody: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
    marginBottom: 16,
  },
  dividerDashed: {
    borderBottomWidth: 1,
    borderBottomColor: '#e8e8e8',
    borderStyle: 'dashed',
    marginVertical: 12,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  itemEmoji: { fontSize: 20 },
  itemName: { fontSize: 14, fontWeight: '500', color: '#1a1a1a' },
  itemMeta: { fontSize: 12, color: '#999', marginTop: 1 },
  itemSubtotal: { fontSize: 14, fontWeight: '600', color: '#1a1a1a' },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  totalLabel: { fontSize: 16, fontWeight: '600', color: '#1a1a1a' },
  totalAmount: { fontSize: 20, fontWeight: '700', color: DARK },

  paidBadge: {
    marginTop: 16,
    backgroundColor: '#eaf3de',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  paidText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3b6d11',
    letterSpacing: 1,
  },

  closeBtn: {
    backgroundColor: DARK,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  closeBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});
