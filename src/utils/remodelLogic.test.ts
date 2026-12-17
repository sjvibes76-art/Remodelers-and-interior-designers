import test from 'node:test';
import assert from 'node:assert/strict';
import {
  estimateRemodelCost,
  formatUsd,
  validateEmail,
  validatePhone,
  validateZip,
  calculateStyleQuizResult,
  filterGalleryItems,
} from './remodelLogic';

test('estimateRemodelCost returns ascending min/max USD and weeks by finish tier', () => {
  const essential = estimateRemodelCost({ roomType: 'kitchen', sqft: 200, finishLevel: 'essential' });
  const bespoke = estimateRemodelCost({ roomType: 'kitchen', sqft: 200, finishLevel: 'bespoke' });

  assert.ok(essential.minCost > 0 && essential.minCost < essential.maxCost);
  assert.ok(bespoke.minCost > essential.maxCost);
  assert.ok(bespoke.timelineWeeksMax > essential.timelineWeeksMax);
  assert.equal(formatUsd(essential.minCost).startsWith('$'), true);
});

test('validators verify US email, phone, and ZIP formats accurately', () => {
  assert.equal(validateEmail('client@example.com'), true);
  assert.equal(validateEmail('not-an-email'), false);

  assert.equal(validatePhone('(555) 123-4567'), true);
  assert.equal(validatePhone('1-555-123-4567'), true);
  assert.equal(validatePhone('12345'), false);

  assert.equal(validateZip('78704'), true);
  assert.equal(validateZip('78704-1234'), true);
  assert.equal(validateZip('7870'), false);
});

test('calculateStyleQuizResult selects highest-scoring interior style', () => {
  const result = calculateStyleQuizResult(['Modern', 'Coastal', 'Modern', 'Transitional']);
  assert.equal(result.primaryStyle, 'Modern');
  assert.equal(result.counts.Modern, 2);
});

test('filterGalleryItems filters by category and favorites', () => {
  const sample = [
    { id: '1', category: 'Kitchen' },
    { id: '2', category: 'Bathroom' },
    { id: '3', category: 'Kitchen' },
  ];
  assert.equal(filterGalleryItems(sample, 'Kitchen', false, []).length, 2);
  assert.equal(filterGalleryItems(sample, 'Kitchen', true, ['3']).length, 1);
  assert.equal(filterGalleryItems(sample, 'All', true, ['1', '2']).length, 2);
});
