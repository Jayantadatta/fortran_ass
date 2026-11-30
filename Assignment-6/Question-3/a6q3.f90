program a6q3
    implicit none
    integer, parameter :: inf = 9999
    integer :: d(8,8), n, ne, np, i, j, k, t, wt
    character(len=1) :: p, q
    character(len=8) :: v = 'abcdefgz'
    open(10, file='in_a6q3.txt')
    open(20, file='out_a6q3.txt')
    read(10,*) n, ne
    d = inf
    do i = 1, n
        d(i,i) = 0
    end do
    do t = 1, ne
        read(10,*) p, q, wt
        i = index(v, p)
        j = index(v, q)
        d(i,j) = wt
        d(j,i) = wt
    end do
    do i = 1, n
        do j = 1, n
            do k = 1, n
                if (d(j,i) + d(i,k) < d(j,k)) d(j,k) = d(j,i) + d(i,k)
            end do
        end do
    end do
    write(20,*) 'Shortest distance between each pair of vertices'
    write(20,'(4x, 8a5)') (v(i:i), i = 1, n)
    do i = 1, n
        write(20,'(a4, 8i5)') v(i:i), (d(i,j), j = 1, n)
    end do
    write(20,*)
    read(10,*) np
    do t = 1, np
        read(10,*) p, q
        i = index(v, p)
        j = index(v, q)
        write(20,'(5a, i4)') ' Shortest path length between ', p, ' and ', q, ' = ', d(i,j)
    end do
end program a6q3
