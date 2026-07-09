import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const AVAILABLE_TAGS = ['Tech', 'Design', 'Development', 'Product', 'Lifestyle', 'Tutorial', 'Others'];

export default function CreatePostScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTag, setSelectedTag] = useState('Tech');
  const [customTag, setCustomTag] = useState(''); 

  const handlePublish = () => {
    if (!title.trim() || !description.trim()) {
      alert('Please fill out both the title and description.');
      return;
    }

    const finalTag = selectedTag === 'Others' ? customTag.trim() : selectedTag;

    if (selectedTag === 'Others' && !finalTag) {
      alert('Please specify your custom tag.');
      return;
    }

    const newPost = {
      title: title.trim(),
      description: description.trim(),
      tag: finalTag,
      createdAt: new Date().toISOString(),
    };

    console.log('Publishing Post:', newPost);
    
    // Clear fields on success
    setTitle('');
    setDescription('');
    setCustomTag('');
    setSelectedTag('Tech');
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>New Article</Text>
          <TouchableOpacity style={styles.publishButton} onPress={handlePublish}>
            <Text style={styles.publishButtonText}>Publish</Text>
          </TouchableOpacity>
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent} 
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Post Title Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Title</Text>
            <TextInput
              style={styles.inputField}
              placeholder="Give your story a catchy title..."
              placeholderTextColor="#64748b"
              value={title}
              onChangeText={setTitle}
              maxLength={100}
            />
          </View>

          {/* Tag Selection */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Select Tag</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              style={styles.tagCarousel}
            >
              {AVAILABLE_TAGS.map((tag) => {
                const isSelected = selectedTag === tag;
                return (
                  <TouchableOpacity
                    key={tag}
                    onPress={() => setSelectedTag(tag)}
                    style={[
                      styles.tagChip,
                      isSelected && styles.tagChipActive,
                    ]}
                  >
                    <Text style={[styles.tagText, isSelected && styles.tagTextActive]}>
                      {tag}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Conditional Custom Tag Input Container */}
          {selectedTag === 'Others' && (
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Custom Tag Name</Text>
              <TextInput
                style={styles.inputField}
                placeholder="e.g., Cryptography, Cooking"
                placeholderTextColor="#64748b"
                value={customTag}
                onChangeText={setCustomTag}
                maxLength={20}
                autoFocus // Instantly prompts keyboard focus when 'Others' is tapped
              />
            </View>
          )}

          {/* Description / Content Input */}
          <View style={[styles.inputWrapper, { flex: 1 }]}>
            <Text style={styles.inputLabel}>Description</Text>
            <TextInput
              style={styles.descriptionInput}
              placeholder="What's on your mind? Share your thoughts, code snippets, or design theories here..."
              placeholderTextColor="#64748b"
              multiline
              textAlignVertical="top"
              value={description}
              onChangeText={setDescription}
            />
          </View>
          
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: '#1e293b',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  publishButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  publishButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    flexGrow: 1,
  },
  inputWrapper: {
    marginBottom: 28,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6366f1',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  inputField: {
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontWeight: '600',
    borderWidth: 1,
    borderColor: '#334155',
  },
  tagCarousel: {
    flexDirection: 'row',
  },
  tagChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1e293b',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  tagChipActive: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  tagText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '600',
  },
  tagTextActive: {
    color: '#ffffff',
  },
  descriptionInput: {
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 15,
    lineHeight: 22,
    borderWidth: 1,
    borderColor: '#334155',
    minHeight: 200,
  },
});