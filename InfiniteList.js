import React, { useCallback, useEffect, useRef, useState } from "react";

function InfiniteList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);
  const pageRef = useRef(0);

  const LIMIT = 10;

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const start = pageRef.current * LIMIT;

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=${LIMIT}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();

      // Add new posts
      setItems((prev) => [...prev, ...data]);

      // Move to next page
      pageRef.current += 1;

      // JSONPlaceholder has 100 posts
      if (data.length < LIMIT) {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting) {
          loadMore();
        }
      },
      {
        root: null,
        rootMargin: "300px",
        threshold: 0,
      }
    );

    const loader = loaderRef.current;

    if (loader) {
      observer.observe(loader);
    }

    return () => {
      observer.disconnect();
    };
  }, [loadMore]);

  return (
    <div style={{ width: "600px", margin: "auto" }}>
      <h1>Infinite Scroll</h1>

      {items.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>
            {item.id}. {item.title}
          </h3>

          <p>{item.body}</p>
        </div>
      ))}

      {/* IntersectionObserver watches this element */}
      <div
        ref={loaderRef}
        style={{
          height: "100px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {loading && <h3>Loading...</h3>}

        {!loading && !hasMore && <h3>No more posts</h3>}
      </div>
    </div>
  );
}

export default InfiniteList;
