program a7q5
    implicit none
    integer, parameter :: n = 3
    integer :: i, j
    real(8) :: a(n,n), b(n), l(n,n), u(n,n), y(n), x(n)
    open(10, file='in7q5.txt')
    open(20, file='out7q5.txt')
    do i = 1, n
        read(10,*) a(i,:), b(i)
    end do
    l = 0
    u = 0
    do i = 1, n
        l(i,i) = 1
        do j = i, n
            u(i,j) = a(i,j) - sum(l(i,1:i-1)*u(1:i-1,j))
        end do
        do j = i + 1, n
            l(j,i) = (a(j,i) - sum(l(j,1:i-1)*u(1:i-1,i)))/u(i,i)
        end do
    end do
    do i = 1, n
        y(i) = b(i) - sum(l(i,1:i-1)*y(1:i-1))
    end do
    do i = n, 1, -1
        x(i) = (y(i) - sum(u(i,i+1:n)*x(i+1:n)))/u(i,i)
    end do
    write(20,*) 'L ='
    write(20,'(3f12.6)') (l(i,:), i = 1, n)
    write(20,*) 'U ='
    write(20,'(3f12.6)') (u(i,:), i = 1, n)
    write(20,*) 'Y (from LY = B) ='
    write(20,'(3f12.6)') y
    write(20,*) 'X (from UX = Y) ='
    write(20,'(3f12.6)') x
end program a7q5
