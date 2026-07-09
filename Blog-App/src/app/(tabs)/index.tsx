import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

// Mock data for the UI
const TRENDING_POSTS = [
  {
    id: '1',
    title: 'Designing Interfaces That Feel Alive',
    category: 'Design',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: '2',
    title: 'The Future of Native App Development in 2026',
    category: 'Tech',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60',
  },
];

const RECENT_POSTS = [
  {
    id: '3',
    title: 'Mastering Layouts with Flexbox',
    category: 'Development',
    date: 'July 8',
    author: 'Sarah Chen',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: '4',
    title: 'Why Typography Rules the Web',
    category: 'Typography',
    date: 'July 5',
    author: 'Marcus Vance',
    image: 'https://images.unsplash.com/photo-1561070791-26c113006238?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: '5',
    title: 'Building Consistent Design Systems',
    category: 'Product',
    date: 'July 2',
    author: 'Elena Rostova',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop&q=60',
  },
];

const CATEGORIES = ['All', 'Tech', 'Design', 'Development', 'Product'];

export default function BlogLandingScreen() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <View style={styles.container}>
      {/* Fixed Top Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning,</Text>
          <Text style={styles.username}>Reader 👋</Text>
        </View>
        <TouchableOpacity style={styles.avatarContainer}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' }}
            style={styles.avatar}
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollPadding}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search articles, topics, authors..."
            placeholderTextColor="#64748b"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Horizontal Categories Row */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.categoriesContainer}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveCategory(cat)}
              style={[
                styles.categoryChip,
                activeCategory === cat && styles.categoryChipActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === cat && styles.categoryTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Trending Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending Stories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          snapToInterval={width * 0.75 + 16}
          decelerationRate="fast"
          style={styles.trendingContainer}
        >
          {TRENDING_POSTS.map((post) => (
            <TouchableOpacity key={post.id} style={styles.trendingCard}>
              <Image source={{ uri: post.image }} style={styles.trendingImage} />
              <View style={styles.trendingOverlay}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{post.category}</Text>
                </View>
                <Text style={styles.trendingTitle} numberOfLines={2}>
                  {post.title}
                </Text>
                <Text style={styles.trendingMeta}>{post.readTime}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Recent Articles Section */}
        <Text style={styles.sectionTitleVertical}>Recent Articles</Text>
        
        <View style={styles.verticalList}>
          {RECENT_POSTS.map((post) => (
            <TouchableOpacity key={post.id} style={styles.articleCard}>
              <Image source={{ uri: post.image }} style={styles.articleImage} />
              <View style={styles.articleContent}>
                <Text style={styles.articleCategory}>{post.category}</Text>
                <Text style={styles.articleTitle} numberOfLines={2}>
                  {post.title}
                </Text>
                <View style={styles.articleFooter}>
                  <Text style={styles.articleMeta}>{post.author}</Text>
                  <Text style={styles.articleMetaDot}>•</Text>
                  <Text style={styles.articleMeta}>{post.date}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // Matching premium slate dark background
  },
  scrollPadding: {
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greeting: {
    fontSize: 14,
    color: '#94a3b8',
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginTop: 2,
  },
  avatarContainer: {
    borderWidth: 2,
    borderColor: '#6366f1',
    borderRadius: 24,
    padding: 2,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  searchContainer: {
    paddingHorizontal: 24,
    marginTop: 20,
  },
  searchInput: {
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#334155',
  },
  categoriesContainer: {
    paddingLeft: 24,
    marginTop: 20,
    marginBottom: 10,
    flexDirection: 'row',
  },
  categoryChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#1e293b',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  categoryChipActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  categoryText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#ffffff',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 28,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  seeAllText: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '600',
  },
  trendingContainer: {
    paddingLeft: 24,
  },
  trendingCard: {
    width: width * 0.75,
    height: 220,
    borderRadius: 20,
    marginRight: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  trendingImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  trendingOverlay: {
    // ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.55)', // Gradient-like fallback overlay
    padding: 20,
    justifyContent: 'flex-end',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#10b981', // Emerald green accent
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 10,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  trendingTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    lineHeight: 24,
    marginBottom: 8,
  },
  trendingMeta: {
    color: '#cbd5e1',
    fontSize: 12,
  },
  sectionTitleVertical: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f8fafc',
    paddingHorizontal: 24,
    marginTop: 32,
    marginBottom: 16,
  },
  verticalList: {
    paddingHorizontal: 24,
  },
  articleCard: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  articleImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  articleContent: {
    flex: 1,
    paddingLeft: 16,
    justifyContent: 'center',
  },
  articleCategory: {
    color: '#6366f1',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  articleTitle: {
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: 'bold',
    lineHeight: 20,
    marginBottom: 8,
  },
  articleFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  articleMeta: {
    color: '#64748b',
    fontSize: 12,
  },
  articleMetaDot: {
    color: '#64748b',
    paddingHorizontal: 4,
    fontSize: 12,
  },
});